# 学习英雄 - 后端服务

## 安装依赖

```bash
cd server
npm install
```

## 启动服务

### 开发模式（自动重启）
```bash
npm run dev
```

### 生产模式
```bash
npm start
```

服务将在 `http://localhost:3000` 启动

## API 接口

### 生成题目
**POST** `/api/generate-questions`

请求体:
```json
{
  "subject": "JavaScript",
  "count": 10,
  "difficulty": "medium"
}
```

响应:
```json
{
  "success": true,
  "data": {
    "subject": "JavaScript",
    "count": 10,
    "difficulty": "medium",
    "questions": [...]
  }
}
```

## 小程序配置

1. 在微信小程序后台配置服务器域名: `http://localhost:3000`
2. 修改小程序中的 `utils/ai.js`，将题目生成改为调用后端API
