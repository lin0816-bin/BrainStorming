const https = require('https');

const questionBank = {
  'JavaScript': [
    { question: 'JavaScript中，以下哪个不是原始数据类型？', options: ['String', 'Number', 'Array', 'Boolean'], answer: 2, explanation: 'Array是引用数据类型，不是原始数据类型。JavaScript的原始数据类型包括：String、Number、Boolean、Undefined、Null、Symbol、BigInt。' },
    { question: 'console.log(typeof null) 的输出是什么？', options: ['null', 'undefined', 'object', 'boolean'], answer: 2, explanation: '这是JavaScript的一个历史遗留bug，typeof null会返回"object"。' },
    { question: '以下哪个方法可以用来数组去重？', options: ['Array.filter()', 'new Set()', 'Array.map()', 'Array.reduce()'], answer: 1, explanation: '使用new Set(arr)可以快速去除数组中的重复元素。' },
    { question: 'Promise的三种状态不包括以下哪个？', options: ['pending', 'fulfilled', 'rejected', 'completed'], answer: 3, explanation: 'Promise有三种状态：pending（等待中）、fulfilled（已完成）、rejected（已拒绝）。' },
    { question: 'ES6中引入的let和const的主要特点是什么？', options: ['函数作用域', '块级作用域', '全局作用域', '动态作用域'], answer: 1, explanation: 'let和const都具有块级作用域，而var是函数作用域。' },
    { question: '以下哪个方法用于添加DOM元素？', options: ['appendChild()', 'removeChild()', 'replaceChild()', 'cloneNode()'], answer: 0, explanation: 'appendChild()方法用于在父元素的子节点列表末尾添加一个新的子节点。' },
    { question: 'JavaScript中，=== 和 == 的区别是什么？', options: ['没有区别', '===比较值，==比较类型', '===比较值和类型，==只比较值', '===只比较类型，==比较值'], answer: 2, explanation: '===是严格相等运算符，会同时比较值和类型；==是抽象相等运算符，只比较值（会进行类型转换）。' },
    { question: '什么是闭包？', options: ['一种数据结构', '一个函数和其词法环境的组合', '一种循环语句', '一个数组方法'], answer: 1, explanation: '闭包是指一个函数能够记住并访问其词法作用域，即使该函数在其词法作用域之外执行。' },
    { question: '以下哪个不是JavaScript的循环语句？', options: ['for', 'while', 'do...while', 'foreach'], answer: 3, explanation: 'foreach不是JavaScript的循环语句，数组有forEach()方法，但它是函数调用。' },
    { question: 'async/await是基于什么实现的？', options: ['回调函数', 'Promise', 'Generator', '事件监听器'], answer: 1, explanation: 'async/await是基于Promise实现的语法糖，使异步代码看起来像同步代码。' }
  ],
  '前端开发知识': [
    { question: 'HTML中，以下哪个标签用于定义超链接？', options: ['<link>', '<a>', '<href>', '<url>'], answer: 1, explanation: '<a>标签用于定义超链接，通过href属性指定链接地址。' },
    { question: 'CSS中，以下哪个属性用于设置元素的外边距？', options: ['padding', 'border', 'margin', 'spacing'], answer: 2, explanation: 'margin属性用于设置元素的外边距，padding用于内边距。' },
    { question: '以下哪个不是CSS的选择器？', options: ['类选择器', 'ID选择器', '属性选择器', '对象选择器'], answer: 3, explanation: 'CSS常用选择器包括：类选择器(.)、ID选择器(#)、属性选择器([])等，没有对象选择器。' },
    { question: 'React中，用于管理组件内部状态的Hook是？', options: ['useEffect', 'useState', 'useContext', 'useReducer'], answer: 1, explanation: 'useState是React中用于管理组件内部状态的Hook。' },
    { question: '以下哪个HTTP状态码表示"未找到"？', options: ['200', '400', '404', '500'], answer: 2, explanation: '404状态码表示请求的资源未找到；200表示成功；500表示服务器错误。' },
    { question: '什么是DOM？', options: ['文档对象模型', '数据对象模型', '动态对象模型', '数据库对象模型'], answer: 0, explanation: 'DOM（Document Object Model）是文档对象模型，是HTML和XML文档的编程接口。' },
    { question: '以下哪个不是前端框架？', options: ['Vue', 'React', 'Angular', 'Django'], answer: 3, explanation: 'Django是Python后端框架，Vue、React、Angular都是前端框架。' },
    { question: 'CSS Flexbox中，justify-content属性用于？', options: ['垂直对齐', '水平对齐', '设置间距', '设置边框'], answer: 1, explanation: 'justify-content属性用于设置flex容器内项目在主轴（通常是水平方向）上的对齐方式。' },
    { question: 'localStorage和sessionStorage的主要区别是？', options: ['存储容量不同', '数据生命周期不同', 'API不同', '安全性不同'], answer: 1, explanation: 'localStorage的数据永久保存，sessionStorage的数据在页面会话结束时清除。' },
    { question: '什么是SPA？', options: ['单页应用', '多页应用', '静态页面应用', '服务器页面应用'], answer: 0, explanation: 'SPA（Single Page Application）是单页应用，只有一个HTML页面，通过JavaScript动态更新内容。' }
  ],
  'default': [
    { question: '学习这个主题，你需要保持什么心态？', options: ['急躁', '耐心', '骄傲', '懈怠'], answer: 1, explanation: '学习任何知识都需要保持耐心和恒心。' },
    { question: '最好的学习方法是？', options: ['死记硬背', '理解+实践', '临时抱佛脚', '只看不练'], answer: 1, explanation: '理解基础上的实践是最好的学习方法。' },
    { question: '遇到难题时应该？', options: ['放弃', '跳过', '积极思考+求助', '抄袭'], answer: 2, explanation: '遇到难题要积极思考，也可以向他人求助。' },
    { question: '复习的最佳时间是？', options: ['考试前一天', '学习后及时复习', '从不复习', '想起来才复习'], answer: 1, explanation: '根据艾宾浩斯遗忘曲线，学习后及时复习效果最好。' },
    { question: '设定学习目标应该遵循什么原则？', options: ['目标越大越好', 'SMART原则', '不用目标', '随便设定'], answer: 1, explanation: 'SMART原则：Specific具体、Measurable可衡量、Achievable可实现、Relevant相关、Time-bound有时限。' },
    { question: '以下哪种行为有助于提高学习效率？', options: ['边学边玩手机', '保持专注', '熬夜学习', '只看不做'], answer: 1, explanation: '保持专注是提高学习效率的关键因素。' },
    { question: '学习时适当休息的目的是？', options: ['浪费时间', '让大脑恢复精力', '逃避学习', '没有意义'], answer: 1, explanation: '适当休息可以让大脑恢复精力，提高后续学习效率。' },
    { question: '做笔记的主要作用是？', options: ['展示书法', '帮助记忆和理解', '完成任务', '打发时间'], answer: 1, explanation: '做笔记可以帮助我们整理思路、加深记忆和理解。' },
    { question: '小组学习的优势是？', options: ['可以聊天', '互相启发、共同进步', '抄作业', '节省时间'], answer: 1, explanation: '小组学习可以互相启发、讨论问题，共同进步。' },
    { question: '如何保持学习的动力？', options: ['靠意志力硬撑', '设定小目标、及时奖励', '依赖他人', '随心情而定'], answer: 1, explanation: '设定小目标并及时奖励自己，有助于保持学习动力。' }
  ]
};

const categoryKeywords = {
  'JavaScript': ['javascript', 'js', '前端', 'web'],
  '前端开发知识': ['html', 'css', 'react', 'vue', 'angular', '前端'],
  '数学': ['数学', '代数', '几何', '算术', '运算', '方程', '函数', '微积分', '概率', '统计'],
  '历史': ['历史', '古代', '近代', '现代', '朝代', '战争', '革命', '历史人物', '事件'],
  '英语': ['英语', '单词', '语法', '词汇', '翻译', '听力', '阅读', '写作'],
  '物理': ['物理', '力学', '热学', '光学', '电学', '磁学', '能量', '运动'],
  '化学': ['化学', '元素', '分子', '原子', '反应', '方程式', '有机', '无机'],
  '生物': ['生物', '细胞', '基因', '遗传', '进化', '生态', '动物', '植物'],
  '编程': ['编程', '代码', '程序', '算法', '数据结构', '开发', '软件'],
  '文学': ['文学', '小说', '诗歌', '散文', '作家', '作品', '名著'],
  '艺术': ['艺术', '音乐', '绘画', '雕塑', '建筑', '设计', '美学'],
  '体育': ['体育', '运动', '比赛', '健身', '锻炼', '奥林匹克', '运动员']
};

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function matchCategory(subject) {
  const lowerSubject = subject.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    for (const keyword of keywords) {
      if (lowerSubject.includes(keyword.toLowerCase())) {
        return category;
      }
    }
  }
  
  for (const key in questionBank) {
    if (key !== 'default' && lowerSubject.includes(key.toLowerCase())) {
      return key;
    }
  }
  
  return null;
}

function generateDynamicQuestion(subject, index) {
  const templates = [
    {
      question: `关于"${subject}"，以下哪个说法是正确的？`,
      options: [
        `这是关于${subject}的正确说法`,
        `这是关于${subject}的错误说法A`,
        `这是关于${subject}的错误说法B`,
        `这是关于${subject}的错误说法C`
      ],
      answer: 0,
      explanation: `这是一道关于${subject}的动态生成题目，建议通过更深入的学习来掌握相关知识。`
    },
    {
      question: `学习${subject}时，以下哪种方法最有效？`,
      options: [
        '死记硬背',
        '理解原理+多练习',
        '只看不练',
        '临时抱佛脚'
      ],
      answer: 1,
      explanation: '理解原理基础上的多练习是学习任何知识的最有效方法。'
    },
    {
      question: `以下哪个是${subject}的重要概念？`,
      options: [
        `核心概念A（${subject}）`,
        `无关概念B`,
        `无关概念C`,
        `无关概念D`
      ],
      answer: 0,
      explanation: `建议查阅${subject}相关资料，系统学习其核心概念。`
    },
    {
      question: `在${subject}领域，以下哪项是基础？`,
      options: [
        '掌握基本概念',
        '直接做难题',
        '跳过基础',
        '只学高级内容'
      ],
      answer: 0,
      explanation: '任何知识的学习都应该从基础概念开始，循序渐进。'
    },
    {
      question: `关于${subject}的学习，以下说法正确的是？`,
      options: [
        '需要持续学习和实践',
        '可以一蹴而就',
        '不需要复习',
        '只靠天赋就行'
      ],
      answer: 0,
      explanation: '知识的掌握需要持续的学习、实践和复习。'
    }
  ];
  
  const template = templates[index % templates.length];
  return {
    ...template,
    question: template.question,
    options: [...template.options],
    answer: template.answer,
    explanation: template.explanation
  };
}

function generateQuestionsLocal(subject, count, difficulty = 'medium') {
  let selectedQuestions = [];
  
  const matchedCategory = matchCategory(subject);
  
  if (matchedCategory && questionBank[matchedCategory]) {
    selectedQuestions = [...questionBank[matchedCategory]];
  } else if (questionBank[subject]) {
    selectedQuestions = [...questionBank[subject]];
  }
  
  if (selectedQuestions.length === 0) {
    selectedQuestions = [...questionBank['default']];
  }
  
  selectedQuestions = shuffleArray(selectedQuestions).slice(0, count);
  
  if (selectedQuestions.length < count) {
    const fillCount = count - selectedQuestions.length;
    for (let i = 0; i < fillCount; i++) {
      selectedQuestions.push(generateDynamicQuestion(subject, i));
    }
  }
  
  return selectedQuestions;
}

async function generateQuestionsByAI(subject, count, difficulty = 'medium') {
  const apiKey = process.env.VOLCENGINE_API_KEY ||
                 process.env.DASHSCOPE_API_KEY || 
                 process.env.QIANFAN_API_KEY || 
                 process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    console.log('未配置AI API密钥，使用本地题库');
    return generateQuestionsLocal(subject, count, difficulty);
  }

  try {
    const prompt = `请围绕"${subject}"生成${count}道选择题，难度为${difficulty}。
请以JSON数组格式返回，每个题目格式如下：
{
  "question": "题目内容",
  "options": ["选项A", "选项B", "选项C", "选项D"],
  "answer": 0,
  "explanation": "详细解析"
}
answer字段是正确答案的索引（0-3）。只返回JSON数组，不要包含其他内容。`;

    console.log(`正在使用AI生成关于"${subject}"的题目...`);

    if (process.env.VOLCENGINE_API_KEY) {
      return await callVolcEngine(prompt, count, subject);
    } else if (process.env.DASHSCOPE_API_KEY) {
      return await callDashScope(prompt, count, subject);
    } else if (process.env.QIANFAN_API_KEY) {
      return await callQianFan(prompt, count, subject);
    } else if (process.env.OPENAI_API_KEY) {
      return await callOpenAI(prompt, count, subject);
    }
    
    return generateQuestionsLocal(subject, count, difficulty);
  } catch (error) {
    console.error('AI生成失败，使用本地题库:', error.message);
    return generateQuestionsLocal(subject, count, difficulty);
  }
}

function callVolcEngine(prompt, count, subject) {
  return new Promise((resolve, reject) => {
    const baseUrl = process.env.VOLCENGINE_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3';
    const url = new URL(baseUrl + '/chat/completions');
    
    const postData = JSON.stringify({
      model: 'ep-20260316183024-9w4xp',
      messages: [
        { role: 'system', content: '你是一个专业的题库生成助手，擅长生成各种知识领域的选择题。只返回JSON格式的题目数组，不要包含其他内容。' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7
    });

    const options = {
      hostname: url.hostname,
      port: url.port || 443,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.VOLCENGINE_API_KEY}`
      }
    };

    console.log('正在调用火山方舟API...');

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          console.log('火山方舟响应:', data.substring(0, 200));
          const result = JSON.parse(data);
          if (result.error) {
            console.error('火山方舟API错误:', result.error);
            return reject(new Error(result.error.message));
          }
          const content = result.choices[0].message.content;
          const questions = parseAIResponse(content, count, subject);
          resolve(questions);
        } catch (e) {
          console.error('解析火山方舟响应失败:', e, '响应内容:', data);
          reject(e);
        }
      });
    });

    req.on('error', (err) => {
      console.error('火山方舟请求失败:', err);
      reject(err);
    });
    
    req.write(postData);
    req.end();
  });
}

function callDashScope(prompt, count, subject) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      model: 'qwen-turbo',
      input: {
        messages: [
          { role: 'system', content: '你是一个专业的题库生成助手，擅长生成各种知识领域的选择题。' },
          { role: 'user', content: prompt }
        ]
      },
      parameters: {
        result_format: 'message'
      }
    });

    const options = {
      hostname: 'dashscope.aliyuncs.com',
      port: 443,
      path: '/compatible-mode/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DASHSCOPE_API_KEY}`
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          const content = result.choices[0].message.content;
          const questions = parseAIResponse(content, count, subject);
          resolve(questions);
        } catch (e) {
          console.error('解析通义千问响应失败:', e);
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function callQianFan(prompt, count, subject) {
  return new Promise((resolve) => {
    console.log('文心一言API集成示例，使用本地题库');
    resolve(generateQuestionsLocal(subject, count));
  });
}

function callOpenAI(prompt, count, subject) {
  return new Promise((resolve) => {
    console.log('OpenAI API集成示例，使用本地题库');
    resolve(generateQuestionsLocal(subject, count));
  });
}

function parseAIResponse(content, count, subject) {
  try {
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      const questions = JSON.parse(jsonMatch[0]);
      return questions.slice(0, count);
    }
  } catch (e) {
    console.error('解析AI响应失败:', e);
  }
  return generateQuestionsLocal(subject, count);
}

function generateQuestions(subject, count, difficulty = 'medium') {
  return generateQuestionsByAI(subject, count, difficulty);
}

module.exports = {
  generateQuestions
};
