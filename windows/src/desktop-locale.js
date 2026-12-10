import {language,t as shared,localize as sharedLocalize} from '../../android/src/main/assets/locale.js';

const phrases={
 '上架日期':['上架日期','Release date','発売日','발매일'],
 '已保存到 %@':['已儲存至 %@','Saved to %@','%@ に保存しました','%@에 저장했습니다'],
 '已请求下载，请查看浏览器下载记录。':['已開始下載，請查看瀏覽器的下載紀錄。','Download requested. Check your browser downloads.','ダウンロードをリクエストしました。ブラウザーの履歴を確認してください。','다운로드를 요청했습니다. 브라우저의 다운로드 목록을 확인하세요.'],
 '导出失败，请检查目标文件夹的权限和剩余空间。':['匯出失敗，請檢查目標資料夾的權限與剩餘空間。','Export failed. Check the destination folder permissions and free space.','書き出しに失敗しました。保存先の権限と空き容量を確認してください。','내보내지 못했습니다. 대상 폴더의 권한과 여유 공간을 확인하세요.'],
 '内置音效':['內建音效','Built-in','標準の効果音','기본 효과음'],
 '入手价未记录':['入手價未記錄','No purchase price','購入価格未記録','구매가 미기록'],
 '目标价未记录':['目標價未記錄','No target price','目標価格未記録','목표가 미기록'],
 '尚未发布 Windows 正式安装包':['尚未釋出 Windows 正式安裝檔','No public Windows release yet','Windows 正式版はまだ公開されていません','공개된 Windows 정식 버전이 없습니다'],
 '正在下载并验证安装包…':['正在下載並驗證安裝檔…','Downloading and verifying…','ダウンロードして検証中…','다운로드 및 검증 중…'],
 '正在启动安装程序…':['正在啟動安裝程式…','Starting installer…','インストーラーを起動中…','설치 프로그램 시작 중…'],
 '在全部游戏中搜索':['在全部遊戲中搜尋','Search all games','すべてのゲームから検索','전체 게임에서 검색'],
 '缩小':['縮小','Zoom out','縮小','축소'],
 '放大':['放大','Zoom in','拡大','확대'],
 '平移':['平移','Pan','移動','이동'],
 '缩放':['縮放','Zoom','ズーム','확대/축소'],
 '选择':['選擇','Choose','選択','선택'],
 '无法使用这个音频文件。':['無法使用這個音訊檔案。','This audio file could not be opened.','この音声ファイルを読み込めません。','이 음원 파일을 열 수 없습니다.'],
 '排序':['排序','Sort','並べ替え','정렬'],
 '实体版本':['實體版本','Physical edition','パッケージ版の種類','패키지 에디션'],
 '无法读取这份收藏备份。':['無法讀取這份收藏備份檔案。','This backup could not be read.','このバックアップを読み込めません。','이 백업을 읽을 수 없습니다.'],
 '备份中的记录已全部在收藏或心愿单中。':['備份中的所有紀錄均已存在於收藏或願望清單中。','All records have already been imported.','すべての記録はすでに登録済みです。','모든 기록이 이미 등록되어 있습니다.'],
 '收藏视图':['收藏檢視','Collection views','コレクション表示','컬렉션 보기'],
 '卡带陈列架，左右键切换，回车查看详情':['卡匣展示架，可使用左右方向鍵切換，按 Enter 檢視詳情','Cartridge shelf. Use Left/Right arrows to browse and Enter for details.','カード棚。左右キーで切り替え、Enterで詳細を表示します。','카트리지 선반. 좌우 화살표 키로 이동하고 Enter 키로 상세 정보를 봅니다.'],
 '关闭详情':['關閉詳情','Close details','詳細を閉じる','상세 닫기'],
 '3D 卡带，按住鼠标左键拖动或使用方向键旋转，双击复位':['3D 卡匣，按住滑鼠左鍵拖曳或使用方向鍵旋轉，連按兩下復位','3D cartridge. Drag with the left mouse button or use arrow keys to rotate, double-click to reset.','3Dカード。左ドラッグまたは矢印キーで回転、ダブルクリックでリセットします。','3D 카트리지. 마우스 왼쪽 버튼으로 드래그하거나 화살표 키로 회전하고, 더블클릭하면 초기화됩니다.'],
 '已入手，转入收藏':['已入手，轉入收藏','Acquired, move to collection','購入済みにしてコレクションへ','구매 완료, 컬렉션으로 이동'],
 '关闭设置':['關閉設定','Close settings','設定を閉じる','설정 닫기'],
 '封面图库':['封面圖庫','Cover artwork pack','カバー画像パック','커버 아트워크 팩'],
 '下载封面图库':['下載封面圖庫','Download covers','カバーをダウンロード','커버 다운로드'],
 '重新下载':['重新下載','Re-download','再ダウンロード','다시 다운로드'],
 '封面图库已就绪':['封面圖庫已就緒','Cover artwork ready','カバー画像の準備完了','커버 이미지 준비 완료'],
 '正在从 GitHub 下载并验证封面图库…':['正在從 GitHub 下載並驗證封面圖庫…','Downloading and verifying covers from GitHub…','GitHub からカバー画像をダウンロードして検証中…','GitHub에서 커버를 다운로드하고 검증하는 중…'],
 '封面图库尚未下载（可离线使用卡匣文字封面）':['尚未下載封面圖庫（可點擊右側下載）','Covers not downloaded yet (tap button to fetch)','カバー画像が未ダウンロードです','커버 이미지가 아직 다운로드되지 않았습니다'],
 '封面图库下载失败，请检查网络后重试。':['封面圖庫下載失敗，請檢查網路連線後再試一次。','Failed to download covers. Check your connection and try again.','カバー画像のダウンロードに失敗しました。通信状況を確認してください。','커버 다운로드에 실패했습니다. 네트워크를 확인한 뒤 다시 시도해 주세요.']
};
const aliases={
 '卡匣收藏室':'卡带收藏室',
 '發售時間軸':'发售时间线',
 '設定':'设置',
 '新增卡匣':'添加卡带',
 '收藏檢視':'收藏视图',
 '展示架':'陈列架',
 '願望清單':'心愿单',
 '搜尋我的收藏':'搜索我的收藏',
 '搜尋卡匣':'搜索卡带',
 '找不到相符的結果':'无匹配结果',
 '在全部遊戲中搜尋':'在全部游戏中搜索',
 '我的展示架':'我的陈列架',
 '卡匣展示架，可使用左右方向鍵切換，按 Enter 檢視詳情':'卡带陈列架，左右键切换，回车查看详情',
 '卡匣詳情':'卡带详情',
 '編輯':'编辑',
 '刪除':'删除',
 '上一張':'上一张',
 '下一張':'下一张',
 '搜尋遊戲名稱或簡稱':'搜索游戏名或简称',
 '縮小':'缩小',
 '縮放':'缩放',
 '放大':'放大',
 '全覽':'全览',
 '關閉':'关闭',
 '關閉詳情':'关闭详情',
 '3D 卡匣，按住滑鼠左鍵拖曳或使用方向鍵旋轉，連按兩下復位':'3D 卡带，按住鼠标左键拖动或使用方向键旋转，双击复位',
 '已入手，轉入收藏':'已入手，转入收藏',
 '備註':'备注',
 '關閉設定':'关闭设置',
 '外觀':'外观',
 '偏好設定':'偏好设置',
 '封面顯示':'封面显示',
 '滿版':'平铺',
 '模糊襯底':'蒙层',
 '語言':'语言',
 '自訂音效':'自选音效',
 '收藏備份':'收藏备份',
 '匯出收藏備份…':'导出收藏备份…',
 '匯入收藏備份…':'导入收藏备份…',
 '診斷紀錄':'诊断日志',
 '匯出診斷紀錄…':'导出诊断日志…',
 '檢查更新':'检测更新',
 '專案首頁':'项目主页',
 '應用程式語言':'应用语言',
 '還原內建音效':'恢复内置音效',
 '稍後':'稍后',
 '立即更新':'更新安装',
 '搜尋遊戲名稱、簡稱或實體版本':'搜索游戏名、简称或实体版本',
 '找不到符合的實體卡匣，請試試其他名稱或世代。':'没有匹配的实体卡，试试其他名称或世代。',
 '顯示更多':'显示更多',
 '返回選擇遊戲':'返回选游戏',
 '卡匣世代':'卡带世代',
 '預覽同人封面':'预览同人封面',
 '卡匣地區':'卡带地区',
 '包裝版本':'包装版本',
 '依實體卡匣校正編號':'按实卡校正编号',
 '輸入卡面完整編號':'输入卡面完整编号',
 '目標價':'目标价',
 '幣別':'币种',
 '選填':'选填',
 '購買日期':'购买日期',
 '購買通路（選填）':'购买渠道（选填）',
 '備註（選填）':'备注（选填）',
 '自訂卡匣':'自定义卡带',
 '儲存':'保存',
 '封面圖庫':'封面图库',
 '下載封面圖庫':'下载封面图库'
};
const position=['zh-Hant','en','ja','ko'].indexOf(language);
export function t(key){
  const canonical=aliases[key]??key;
  const text=shared(canonical);
  return text!==canonical?text:(phrases[canonical]?.[position]??(language==='zh-Hans'?canonical:key));
}
export function localize(){
  sharedLocalize();
  for(const node of document.querySelectorAll('[aria-label],[placeholder]')){
    for(const name of ['aria-label','placeholder'])if(node.hasAttribute(name))node.setAttribute(name,t(node.getAttribute(name)));
  }
  const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){
    const node=walk.currentNode,key=node.data.trim();
    if(key&&(aliases[key]||phrases[key])){
      const translated=t(key);
      if(translated!==key)node.data=node.data.replace(key,translated);
    }
  }
}
