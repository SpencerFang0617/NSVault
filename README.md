# NS Vault（Windows 版）

一套用來管理 Nintendo Switch 與 Nintendo Switch 2 實體卡匣的收藏工具，可在展示架上瀏覽收藏、旋轉檢視 3D 卡匣背面，或將想入手的版本加入願望清單。

## 下載 0.5.2

| 平台 | 安裝檔 | 安裝方式 |
| --- | --- | --- |
| Windows x64 | [下載 Windows 安裝程式 (MSI)](https://github.com/SpencerFang0617/NSVault/releases/download/v0.5.2/NSVault-Windows-0.5.2-x64.msi) | 連按兩下 MSI，依正體中文安裝精靈將程式安裝至 `C:\Program Files\NS Vault Preview\`。 |

為了縮減安裝檔體積，本版 MSI 僅包含應用程式本體與 3D 模型；完整的遊戲封面圖庫（`NSVault-Windows-0.5.2-covers.tar`）會在首次啟動時自動從 GitHub Releases 下載並驗證 SHA-256 後快取至 `%LOCALAPPDATA%\app.nsvault.preview\covers\`（未下載前仍可正常離線顯示卡匣文字封面，亦可在「設定 → 版本」手動下載或重新下載）。

已安裝舊版的使用者可在「設定 → 版本」檢查更新，或從 [Releases 頁面](https://github.com/SpencerFang0617/NSVault/releases) 下載新版 MSI 覆蓋安裝，亦可於 [GitHub Actions](https://github.com/SpencerFang0617/NSVault/actions) 下載每次建置的產物。

Windows 安裝檔尚未使用 Authenticode 數位簽章，首次執行時系統可能會跳出安全性提示；各版本頁面亦提供 `SHA256SUMS.txt` 供驗證檔案完整性。

## 功能與使用方式

- **展示架與願望清單**：初次開啟時提供七張可編輯的範例卡匣。可在左側切換「展示架」與「願望清單」，依加入時間、價格、購買時間或名稱排序，並支援依世代（NS1 / NS2）篩選與搜尋。
- **卡匣詳情與 3D 檢視**：點選置中卡匣即可開啟詳情，按住滑鼠左鍵拖曳或使用方向鍵旋轉 3D 卡匣模型，並可為每張卡匣單獨調整磨損度。
- **發行資料庫與時間軸**：依遊戲名稱、別名、實體版本或卡匣編號搜尋並選擇世代與地區，記錄入手價、幣別、購買日期、通路與備註；也可在「發售時間軸」依地區與世代瀏覽、縮放檢視 4,600 筆發行紀錄，並直接加入收藏或願望清單。
- **區域網路同步**：在「設定 → 裝置同步」配對同一區域網路內的裝置，支援手動或自動同步收藏、願望清單與「遊戲相簿」中的截圖或影片（JSON 備份檔不含相簿媒體）。
- **備份與個人化設定**：支援「同人封面」切換、外觀模式、語言、封面顯示方式、自訂操作音效，以及匯入／匯出 JSON 收藏備份與最近 72 小時的診斷紀錄。

## 問題回報與聯絡

如有使用問題、錯誤回報或功能建議，歡迎前往 [GitHub Issues](https://github.com/SpencerFang0617/NSVault/issues) 提出，或透過 Git 提交紀錄中的 Email 與維護者聯絡。

## 從原始碼建置（Windows x64）

本儲存庫已內建 GitHub Actions 工作流程（[build-windows.yml](.github/workflows/build-windows.yml)），可在雲端自動完成封面驗證、測試與 Windows MSI 安裝檔打包；詳細本機建置指令請見 [Windows 建置說明](windows/README.md)。

```sh
git clone https://github.com/SpencerFang0617/NSVault.git
cd NSVault
bash macOS/prepare-covers.sh
cd windows
npm ci
npm run tauri -- build --target x86_64-pc-windows-msvc --bundles msi
```

## 授權條款

本分支修改與整合後之程式碼採用 **GNU Affero General Public License v3.0 (AGPL-3.0)** 授權（見 [LICENSE](LICENSE)）；上游基礎程式碼源自 [GuLu-Mi/NSVault](https://github.com/GuLu-Mi/NSVault) 的 MIT 授權（原版權聲明保留於 [NOTICE](NOTICE)）。遊戲圖像、角色與商標權利歸各自權利人所有，程式碼授權不涵蓋這些素材（[卡面來源](catalog/art-sources.json)）。本專案為獨立收藏工具，與任天堂無隸屬關係。
