require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { generateQuestions } = require('./questionGenerator');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: '学习英雄后端服务已启动',
    version: '1.0.0',
    endpoints: {
      generateQuestions: 'POST /api/generate-questions'
    }
  });
});

app.post('/api/generate-questions', async (req, res) => {
  try {
    const { subject, count = 10, difficulty = 'medium' } = req.body;
    
    if (!subject) {
      return res.status(400).json({
        success: false,
        error: '请提供学习主题'
      });
    }

    console.log(`正在生成关于"${subject}"的${count}道题目...`);
    
    const questions = await generateQuestions(subject, count, difficulty);
    
    res.json({
      success: true,
      data: {
        subject,
        count: questions.length,
        difficulty,
        questions
      }
    });
    
  } catch (error) {
    console.error('生成题目出错:', error);
    res.status(500).json({
      success: false,
      error: '生成题目失败，请稍后重试'
    });
  }
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║                                        ║
║   学习英雄后端服务已启动!              ║
║                                        ║
║   服务地址: http://localhost:${PORT}     ║
║                                        ║
╚════════════════════════════════════════╝
  `);
});
