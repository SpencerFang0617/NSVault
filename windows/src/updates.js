import {t} from './desktop-locale.js';
export function setupUpdates(onCoversReady) {
  const get = id => document.getElementById(id);
  const checkButton = get('checkUpdate'), note = get('updateNote'), prompt = get('updatePrompt');
  const coverRow = get('coverPackRow'), coverButton = get('downloadCovers'), coverNote = get('coverNote');
  const invoke = window.__TAURI_INTERNALS__?.invoke.bind(window.__TAURI_INTERNALS__);
  let available, busy = false, pendingPrompt = false, coverBusy = false;

  function showPrompt() {
    if (pendingPrompt && !document.querySelector('dialog[open]')) {
      pendingPrompt = false;
      get('newVersion').textContent = t('发现新版本')+' '+available;
      prompt.showModal();
    }
  }
  document.addEventListener('close', showPrompt, true);
  function display(result) {
    available = result.state === 'available' ? result.version : null;
    checkButton.textContent = available ? t('更新至 %@').replace('%@',available) : t('检测更新');
    note.textContent = available ? t('发现新版本')+' '+available :
      result.state === 'current' ? t('已是最新版本') : t('尚未发布 Windows 正式安装包');
  }

  async function check(cold) {
    if (busy) return;
    busy = checkButton.disabled = true;
    if (!cold) note.textContent = t('正在检测更新…');
    try {
      const result = await invoke('check_update');
      sessionStorage.setItem('vault-update-result', JSON.stringify(result));
      display(result);
      pendingPrompt = cold && !!available;
      showPrompt();
    } catch {
      note.textContent = t('暂时无法检测更新，请重试。');
    } finally { busy = checkButton.disabled = false; }
  }

  async function install() {
    if (busy || !available) return;
    busy = checkButton.disabled = true;
    pendingPrompt = false;
    if (prompt.open) prompt.close();
    if (!get('settings').open) get('settings').showModal();
    note.textContent = t('正在下载并验证安装包…');
    try {
      await invoke('install_update', {version: available});
      note.textContent = t('正在启动安装程序…');
    } catch {
      note.textContent = t('下载或验证失败，请重试。');
      busy = checkButton.disabled = false;
    }
  }
  checkButton.onclick = () => available ? install() : check(false);
  prompt.querySelector('.dismiss-update').onclick = () => prompt.close();
  get('installUpdate').onclick = install;

  async function fetchCovers() {
    if (!invoke || coverBusy) return;
    coverBusy = coverButton.disabled = true;
    coverNote.textContent = t('正在从 GitHub 下载并验证封面图库…');
    try {
      await invoke('download_covers');
      coverNote.textContent = t('封面图库已就绪');
      coverButton.textContent = t('重新下载');
      onCoversReady?.();
    } catch {
      coverNote.textContent = t('封面图库下载失败，请检查网络后重试。');
      coverButton.textContent = t('下载封面图库');
    } finally {
      coverBusy = coverButton.disabled = false;
    }
  }
  if (!invoke && coverRow) coverRow.hidden = true;
  if (invoke && coverButton) {
    coverButton.onclick = fetchCovers;
    invoke('covers_status').then(status => {
      if (status?.ready) {
        coverNote.textContent = t('封面图库已就绪');
        coverButton.textContent = t('重新下载');
      } else {
        coverNote.textContent = t('封面图库尚未下载（可离线使用卡匣文字封面）');
        fetchCovers();
      }
    }).catch(() => {});
  }

  // Switching between collection and wishlist loads a new document in the same window.
  const lastCheck = sessionStorage.getItem('vault-update-result');
  if (invoke && lastCheck) display(JSON.parse(lastCheck));
  else if (invoke) check(true);
}
