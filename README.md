# 商場互動導覽機台

為百貨商場設計的直立式互動導覽機台，畫面尺寸為 **1080 × 1920**。提供品牌導覽、拍照分析推薦品牌、線上購物導流與拍貼機等功能。

> 這是作品展示版。畫面中的商場、品牌、商品與活動皆為虛構，與任何真實公司無關。

## 如何開啟

### 線上試玩（展示版）

試玩網址在這個 repo 首頁右側的 **About**。

展示版的所有 API 都換成內建的假資料（`src/demo/mockApi.js`），不會連到任何真實後端。拍照相關功能需要允許瀏覽器使用相機。

### 在本機執行

需要先安裝 [Node.js](https://nodejs.org/)（建議 20 以上），第一次執行前先安裝套件：

```bash
npm install
```

| 要開啟的內容 | 指令 |
| --- | --- |
| 導覽機台的展示版（使用假資料，Windows PowerShell） | `$env:VITE_DEMO="true"; npm run dev:main` |
| 導覽機台（原始碼在 `src/`，需自備 API） | `npm run dev:main` |
| 線上小助手（原始碼在 `src_chatbot/`，需自備 API） | `npm run dev:chatbot` |

自備 API 時，用環境變數 `VITE_API_BASE` 設定後端網址，未設定時使用 `/api`。

啟動後打開 http://localhost:1101 。建議把瀏覽器視窗調成直式，或用開發者工具的裝置模式設定成 1080 × 1920 來檢視。

## 功能基本操作指引

首頁上方是輪播，下方有四個功能入口，點一下即可進入：

### 1. 品牌導覽（BRAND GUIDE）

1. 從上方選擇分類：女士、男士、兒童、超市、美妝保養、香水香氛、3C家電、LIFESTYLE。
2. 下方會列出該分類的品牌，點選品牌進入品牌介紹頁。
3. 品牌頁會顯示品牌介紹與「獨家推薦」商品，用手機掃描畫面上的 QR code 可以在手機上打開同一頁。

### 2. 品牌推薦（RECOMMENDED BRAND）

1. 依畫面提示站在鏡頭前，請先脫下口罩、帽子。
2. 系統拍照並進行分析（顯示「分析中」）。
3. 分析完成後，畫面會列出推薦給你的品牌與介紹。
   - 展示版不會真的分析影像，推薦結果是隨機挑選的，影像也不會上傳。

### 3. 線上購物（ONLINE SHOP）

顯示線上購物的導購畫面（示範畫面，不提供實際交易）。

### 4. 拍貼機（PHOTO BOOTH）

1. **選擇相框**：從四款相框中挑一個。
2. **拍照**：按下拍照鈕，倒數五秒後自動拍照；看鏡頭的位置有提示。想放棄可以按「取消拍照」。
3. **確認照片**：滿意就按確認，不滿意可以重拍。
4. **輸入 E-mail**：用畫面上的鍵盤輸入信箱，並勾選「個人資料提供同意書」中的「我同意」。
5. **取得照片**：照片會寄到你的信箱，也可以掃描畫面上的 QR code 下載。
   - 展示版不會真的寄信，QR code 會指向展示網站本身。

## 素材與授權

- 品牌與商品示意圖由程式產生（`src/data/brandArt.js`），輪播、相框、小助手與主要圖示是為展示版重新繪製的圖形，沒有使用真實品牌的 logo 或商品照片。
- 字型：[思源宋體 Source Han Serif](https://github.com/adobe-fonts/source-han-serif)，以 SIL Open Font License 1.1 授權，授權全文在 `src/assets/font/SourceHanSerifTC/LICENSE.txt`；Noto Sans TC 由 Google Fonts 載入，同為 SIL Open Font License 1.1。
- 套件：Vue、Vue Router、Pinia、vue-i18n、VueUse、axios、Swiper、html2canvas、qrcode.vue、marked、Moment.js、Sass、Vite，皆為 MIT 授權。
