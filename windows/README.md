# NS Vault Windows 0.5.3

[下載 Windows 0.5.3 x64 安裝程式 (MSI)](https://github.com/SpencerFang0617/NSVault/releases/download/v0.5.3/NSVault-Windows-0.5.3-x64.msi)。

本版改採微軟標準 64 位元 **Windows Installer (`.msi`)**，預設安裝至 `C:\Program Files\NS Vault Preview\`，使用者資料與封面快取則依微軟規範存放於 `%LOCALAPPDATA%\app.nsvault.preview\`。完整遊戲封面圖庫（`NSVault-Windows-0.5.3-covers.tar`）會在首次啟動時自動從 GitHub Releases 下載並驗證 SHA-256，大幅縮小 MSI 安裝包體積。

展示架初次開啟時有七張可編輯的範例卡匣。在左側切換「展示架」與「願望清單」，或從頂部進入「發售時間軸」。左右拖曳、滾動滑鼠滾輪或按方向鍵可切換展示的卡匣，點選置中卡匣可檢視 3D 模型。

新增卡匣可依遊戲名稱、別名、實體版本或卡匣編號搜尋。收藏可記錄實付價、目標價、購買日期、通路與備註；從願望清單轉入收藏時會保留實體版本與目標價。

## Windows x64 建置

需要 Go 1.22+、Node.js 22.12 或更高版本、Python 3 與 Pillow、Rust MSVC 工具鏈、Visual Studio C++ Build Tools 及 WebView2。從專案根目錄使用 Git Bash 執行以下指令，下載封面資源並建置（若在英文語系 Windows 環境執行，請先設定 `PYTHONUTF8=1`）：

```shell
export PYTHONUTF8=1
bash macOS/prepare-covers.sh
cd windows
npm ci
npm run tauri -- build --target x86_64-pc-windows-msvc --bundles msi
```

安裝程式位於 `src-tauri/target/x86_64-pc-windows-msvc/release/bundle/msi/`。正式發佈時可使用 `vX.Y.Z` 標籤觸發 GitHub Actions 自動打包並上傳至 GitHub Release（產物命名為 `NSVault-Windows-X.Y.Z-x64.msi` 與 `NSVault-Windows-X.Y.Z-covers.tar`）。Windows 用戶端會在冷啟動與手動檢查時查找新版，並在啟動 `msiexec` 升級前核對檔案的 SHA-256。
