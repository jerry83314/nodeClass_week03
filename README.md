# Posts API（Express + MongoDB）

使用 Express 與 Mongoose 實作的貼文 API，為 Node.js 課程第三週的練習專案。

功能與第二週的 [原生 `http` 版本](https://github.com/jerry83314/nodeClass_week02) 相同，這週改用 Express 重寫。

## 本週重點

- 以 `express-generator` 的結構建立專案
- 用 `express.Router()` 把路由拆到 `routes/`，取代 `if / else if` 判斷
- 用 `express.json()` 解析請求內容，取代手動監聽 `data` 與 `end` 事件
- 用 `req.params.id` 取得網址中的 ID
- 更新時加上 `runValidators`，讓 Mongoose 也驗證更新的內容

## 使用技術

- Node.js、Express 4
- MongoDB、Mongoose 6
- dotenv、morgan、cookie-parser

## 安裝與執行

```bash
git clone https://github.com/jerry83314/nodeClass_week03.git
cd nodeClass_week03
npm install
```

在專案根目錄建立 `config.env`，填入自己的 MongoDB 連線資訊：

```
DATABASE=mongodb+srv://<username>:<password>@<cluster-url>/<database>
DATABASE_PASSWORD=your_password
```

`DATABASE` 裡的 `<password>` 請原樣保留，程式啟動時會自動換成 `DATABASE_PASSWORD` 的值，其他 `<...>` 則要換成自己的資料。`config.env` 已列入 `.gitignore`，請勿上傳。

```bash
npm start
```

看到 `連接資料庫成功` 代表已連上資料庫。伺服器預設執行於 `http://localhost:3000`，可用環境變數 `PORT` 更改。

`npm run dev` 會在修改程式後自動重啟，需先安裝 nodemon（`npm install -g nodemon`）。

## API

| 方法 | 路徑 | 說明 |
| --- | --- | --- |
| GET | `/posts` | 取得所有貼文 |
| POST | `/posts` | 新增貼文，`name`、`content` 必填，可帶 `tags` |
| PATCH | `/posts/:id` | 修改單筆貼文，`content` 必填 |
| DELETE | `/posts` | 刪除所有貼文 |
| DELETE | `/posts/:id` | 刪除單筆貼文 |

### 範例

```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"name":"Bing","tags":["插畫"],"content":"今天畫什麼呢"}'
```

### 回應格式

成功時狀態碼為 `200`，並回傳目前所有貼文：

```json
{
  "status": "success",
  "data": []
}
```

失敗時狀態碼為 `400`，`error` 欄位會附上詳細原因：

```json
{
  "status": "false",
  "message": "格式錯誤",
  "error": {}
}
```

## 已知限制

- 沒有設定 CORS，瀏覽器無法從其他來源呼叫
- ID 格式正確但資料不存在時，修改與刪除仍會回傳成功
- 新增時 `createAt` 會被設為空值，不會記錄建立時間

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `bin/www` | 啟動伺服器 |
| `app.js` | 建立 Express app、連接資料庫、掛載 middleware 與路由 |
| `routes/posts.js` | 貼文路由 |
| `models/postsModel.js` | 貼文的 Mongoose Schema 與 Model |
| `nodeClass__week03 - heroku.postman_collection.json` | Postman 測試集合，本機測試時請將網址改為 `http://localhost:3000` |
