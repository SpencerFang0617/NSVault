use crate::update_release::{verify, Release, REPO};
use crate::updates::curl;
use semver::Version;
use serde_json::{json, Value};
use std::{
    fs::{self, File},
    path::{Component, Path, PathBuf},
    sync::{Arc, Mutex},
};
use tar::Archive;
use tauri::Manager;

const COVER_MARKER: &str = ".ready-v1";

#[derive(Default)]
pub struct CoverSyncState(Arc<Mutex<()>>);

fn covers_dir(app: &tauri::AppHandle) -> Result<PathBuf, String> {
    Ok(app.path().app_local_data_dir().map_err(|e| e.to_string())?.join("covers"))
}

fn is_safe_cover_path(path: &Path) -> bool {
    let parts: Vec<Component<'_>> = path.components().collect();
    if !parts.iter().all(|c| matches!(c, Component::Normal(_))) {
        return false;
    }
    let valid_prefix = match parts.as_slice() {
        [Component::Normal(top), Component::Normal(_)] => matches!(top.to_str(), Some("art" | "fan-art")),
        [Component::Normal(top), Component::Normal(sub), Component::Normal(_)] => {
            top.to_str() == Some("thumbs") && matches!(sub.to_str(), Some("art" | "fan-art"))
        }
        _ => false,
    };
    valid_prefix && path.extension().and_then(|e| e.to_str()).is_some_and(|e| e.eq_ignore_ascii_case("webp"))
}

pub fn read_cover(app: &tauri::AppHandle, raw_path: &str) -> Option<Vec<u8>> {
    let trimmed = raw_path.trim_start_matches('/');
    if trimmed.contains('\\') || trimmed.contains('\0') {
        return None;
    }
    let rel = Path::new(trimmed);
    if !is_safe_cover_path(rel) {
        return None;
    }
    let full = covers_dir(app).ok()?.join(rel);
    fs::read(full).ok()
}

fn cover_release_in(releases: &[Value], current: &Version) -> Option<Release> {
    let candidates: Vec<Release> = releases.iter().filter_map(|release| {
        if release["draft"].as_bool()? || release["prerelease"].as_bool()? { return None; }
        let tag = release["tag_name"].as_str()?;
        let version = Version::parse(tag.strip_prefix('v').unwrap_or(tag)).ok()?;
        if !version.pre.is_empty() || !version.build.is_empty() { return None; }
        let filename = format!("NSVault-Windows-{version}-covers.tar");
        let url = format!("https://github.com/{REPO}/releases/download/{tag}/{filename}");
        let asset = release["assets"].as_array()?.iter().find(|asset|
            asset["name"] == filename && asset["browser_download_url"] == url && asset["state"] == "uploaded")?;
        let digest = asset["digest"].as_str().unwrap_or("").to_owned();
        let hex = digest.strip_prefix("sha256:")?;
        let size = asset["size"].as_u64()?;
        if size == 0 || hex.len() != 64 || !hex.bytes().all(|b| b.is_ascii_hexdigit()) { return None; }
        Some(Release { version, url, size, digest })
    }).collect();
    candidates.iter().find(|r| &r.version == current).cloned()
        .or_else(|| candidates.into_iter().max_by(|a, b| a.version.cmp(&b.version)))
}

fn find_cover_pack(current: &Version) -> Result<Release, String> {
    let mut best: Option<Release> = None;
    for page in 1.. {
        let output = curl()?.args(["--max-time", "30", "--header", "Accept: application/vnd.github+json"])
            .arg(format!("https://api.github.com/repos/{REPO}/releases?per_page=100&page={page}"))
            .output().map_err(|e| e.to_string())?;
        if !output.status.success() { return Err("Failed to query cover pack release".into()); }
        let items: Vec<Value> = serde_json::from_slice(&output.stdout).map_err(|e| e.to_string())?;
        if let Some(found) = cover_release_in(&items, current) {
            if &found.version == current { return Ok(found); }
            if best.as_ref().is_none_or(|old| old.version < found.version) { best = Some(found); }
        }
        if items.len() < 100 { break; }
    }
    best.ok_or_else(|| "Cover pack not published".into())
}

fn download_and_extract(dir: &Path, current: &Version) -> Result<(), String> {
    let release = find_cover_pack(current)?;
    fs::create_dir_all(dir).map_err(|e| e.to_string())?;
    let partial = dir.join(format!("covers.{}.part", std::process::id()));
    let staging = dir.join(format!("staging-{}", std::process::id()));
    let _ = fs::remove_dir_all(&staging);
    let result = (|| -> Result<(), String> {
        let status = curl()?.args(["--max-time", "1200", "--max-filesize"])
            .arg(release.size.to_string()).arg("--output").arg(&partial)
            .arg(&release.url).status().map_err(|e| e.to_string())?;
        if !status.success() { return Err("Cover download failed".into()); }
        let file = File::open(&partial).map_err(|e| e.to_string())?;
        verify(file, &release).map_err(|e| e.to_string())?;

        fs::create_dir_all(&staging).map_err(|e| e.to_string())?;
        let mut archive = Archive::new(File::open(&partial).map_err(|e| e.to_string())?);
        for entry in archive.entries().map_err(|e| e.to_string())? {
            let mut entry = entry.map_err(|e| e.to_string())?;
            if entry.header().entry_type().is_dir() { continue; }
            if !entry.header().entry_type().is_file() {
                return Err("Unexpected non-file entry in cover archive".into());
            }
            let rel = entry.path().map_err(|e| e.to_string())?.into_owned();
            if !is_safe_cover_path(&rel) {
                return Err(format!("Unexpected path in cover archive: {}", rel.display()));
            }
            let dest = staging.join(&rel);
            if let Some(parent) = dest.parent() {
                fs::create_dir_all(parent).map_err(|e| e.to_string())?;
            }
            entry.unpack(&dest).map_err(|e| e.to_string())?;
        }
        for folder in ["art", "fan-art", "thumbs"] {
            let src = staging.join(folder);
            if src.is_dir() {
                let target = dir.join(folder);
                if target.exists() { fs::remove_dir_all(&target).map_err(|e| e.to_string())?; }
                fs::rename(&src, &target).map_err(|e| e.to_string())?;
            }
        }
        fs::write(dir.join(COVER_MARKER), release.version.to_string()).map_err(|e| e.to_string())?;
        Ok(())
    })();
    let _ = fs::remove_file(&partial);
    let _ = fs::remove_dir_all(&staging);
    result
}

#[tauri::command]
pub async fn covers_status(app: tauri::AppHandle) -> Result<Value, String> {
    let dir = covers_dir(&app)?;
    Ok(json!({ "ready": dir.join(COVER_MARKER).is_file() }))
}

#[tauri::command]
pub async fn download_covers(app: tauri::AppHandle, state: tauri::State<'_, CoverSyncState>) -> Result<Value, String> {
    let dir = covers_dir(&app)?;
    let current = app.package_info().version.clone();
    let lock = Arc::clone(&state.0);
    tauri::async_runtime::spawn_blocking(move || {
        let _guard = lock.lock().map_err(|e| e.to_string())?;
        download_and_extract(&dir, &current)
    }).await.map_err(|e| e.to_string())??;
    Ok(json!({ "ready": true }))
}
