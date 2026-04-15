# 学习英雄 - AI问答引导式学习小程序

## 项目简介

《学习英雄》是一款以AI问答为核心的微信小程序，通过闯关答题的形式，为用户提供轻松有趣的学习体验。

## 功能特性

- ✅ **自主主题**：用户可自由设定学习或测验主题
- ✅ **AI驱动**：智能生成个性化知识问答（支持火山方舟、通义千问等）
- ✅ **闯关模式**：游戏化答题，提升学习兴趣
- ✅ **知识解析**：每题配有详细解析，帮助用户真正理解
- ✅ **学习中心**：学习历史、成就徽章、错题本
- ✅ **个人中心**：用户信息、学习报告、设置
- ✅ **排行榜**：总榜/周榜/日榜
- ✅ **错题本**：错题管理、重新练习

## 技术栈

### 小程序
- 微信小程序原生框架
- 原生 JavaScript
- WXML / WXSS

### 后端
- Node.js + Express
- 火山方舟 API (字节跳动)
- 通义千问 API (阿里云，可选)

## 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/你的用户名/学习英雄.git
cd 学习英雄
```

### 2. 配置后端

```bash
cd server
npm install
```

复制 `.env.example` 为 `.env` 并配置你的API密钥：

```bash
cp .env.example .env
# 编辑 .env 文件，填入你的火山方舟API密钥
```

### 3. 启动后端服务

```bash
npm start
```

看到以下提示表示启动成功：
```
╔════════════════════════════════════════╗
║                                        ║
║   学习英雄后端服务已启动!              ║
║                                        ║
║   服务地址: http://localhost:3000     ║
║                                        ║
╚════════════════════════════════════════╝
```

### 4. 运行小程序

1. 打开微信开发者工具
2. 导入项目目录
3. 点击"编译"即可

## 项目结构

```
学习英雄/
├── app.js/json/wxss          # 小程序入口
├── pages/                    # 页面目录
│   ├── home/                 # 首页
│   ├── theme-setting/         # 主题设置页
│   ├── quiz/                 # 答题页
│   ├── result/               # 结果页
│   ├── learning-center/       # 学习中心
│   ├── profile/               # 个人中心
│   ├── ranking/               # 排行榜
│   └── wrong-questions/       # 错题本
├── utils/                     # 工具函数
│   ├── ai.js                 # AI题目生成
│   ├── storage.js            # 本地存储
│   └── tools.js              # 通用工具
├── server/                    # 后端服务
│   ├── index.js              # Express服务器
│   ├── questionGenerator.js  # 题目生成器
│   ├── package.json
│   └── .env.example
└── README.md
```

## API接口

### 生成题目
**POST** `/api/generate-questions`

请求体:
```json
{
  "subject": "量子物理",
  "count": 10,
  "difficulty": "medium"
}
```

响应:
```json
{
  "success": true,
  "data": {
    "subject": "量子物理",
    "count": 10,
    "difficulty": "medium",
    "questions": [...]
  }
}
```

## 配置说明

### 火山方舟API（已集成）

1. 访问 [火山方舟](https://www.volcengine.com/product/ark)
2. 创建API Key和接入点
3. 在 `server/.env` 中配置：

```env
VOLCENGINE_API_KEY=你的API密钥
VOLCENGINE_BASE_URL=https://ark.cn-beijing.volces.com/api/v3
```

### 通义千问API（可选）

```env
DASHSCOPE_API_KEY=你的API密钥
```

## 注意事项

1. **后端服务必须一直运行**，小程序才能调用AI生成题目
2. 微信小程序开发时，需在开发者工具中关闭"不校验合法域名"
3. 正式发布时，需要配置HTTPS服务器域名

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License
