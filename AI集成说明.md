# AI API 集成说明

## 📋 概述

后端已支持AI API集成，目前已集成：
- ✅ **火山方舟**（字节跳动）- 完整实现 ⭐ 已配置
- ✅ **通义千问**（阿里云）- 完整实现
- 🔄 **文心一言**（百度）- 预留接口
- 🔄 **OpenAI** - 预留接口

## 🚀 快速开始

### 1. 配置API密钥

**好消息！火山方舟API已为你配置好了！**

`.env` 文件已创建在 `server/` 目录下，包含你的API密钥。

### 火山方舟（已配置 ⭐）

你的API信息已配置：
- API Key: `001567ea-bd96-4b5b-8e9d-94f959443925`
- 接入点ID: `ep-20260316183024-9w4xp`

配置已在 `.env` 文件中，无需修改！

### 文心一言

1. 访问 [百度千帆平台](https://cloud.baidu.com/product/wenxinworkshop)
2. 创建应用获取API Key和Secret Key
3. 在 `.env` 中配置：

```env
QIANFAN_API_KEY=your_api_key
QIANFAN_SECRET_KEY=your_secret_key
```

### OpenAI

1. 获取OpenAI API Key
2. 在 `.env` 中配置：

```env
OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
OPENAI_BASE_URL=https://api.openai.com/v1
```

### 2. 安装依赖

```bash
cd server
npm install
```

### 3. 启动服务

```bash
npm start
```

## 🔧 工作原理

1. **检查API密钥** - 后端启动时检查环境变量
2. **优先使用AI** - 如果有API密钥，调用AI生成题目
3. **降级策略** - 如果AI调用失败或无密钥，自动使用本地题库
4. **智能解析** - 解析AI返回的JSON格式题目

## 📝 提示词模板

当前使用的提示词：

```
请围绕"{subject}"生成{count}道选择题，难度为{difficulty}。
请以JSON数组格式返回，每个题目格式如下：
{
  "question": "题目内容",
  "options": ["选项A", "选项B", "选项C", "选项D"],
  "answer": 0,
  "explanation": "详细解析"
}
answer字段是正确答案的索引（0-3）。
```

你可以在 `server/questionGenerator.js` 中修改提示词以获得更好的效果。

## 🎯 使用示例

### 启动服务后，测试API：

```bash
curl -X POST http://localhost:3000/api/generate-questions \
  -H "Content-Type: application/json" \
  -d '{
    "subject": "Python编程",
    "count": 5,
    "difficulty": "medium"
  }'
```

### 小程序会自动：

1. 调用后端API
2. 如果有AI密钥，使用AI生成题目
3. 如果没有或失败，使用本地题库

## 💡 注意事项

1. **免费额度** - 通义千问有免费额度，适合个人使用
2. **网络请求** - 确保服务器可以访问外网
3. **成本控制** - 注意API调用次数，避免超出免费额度
4. **降级可用** - 即使没有AI密钥，小程序也能正常使用

祝你使用愉快！🎉
