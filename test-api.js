const http = require('http');

console.log('========================================');
console.log('  学习英雄 - API测试');
console.log('========================================');
console.log();

const testSubject = '量子物理';
const testCount = 5;

console.log(`测试主题: ${testSubject}`);
console.log(`题目数量: ${testCount}`);
console.log();
console.log('正在请求API...');
console.log();

const postData = JSON.stringify({
  subject: testSubject,
  count: testCount,
  difficulty: 'medium'
});

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/generate-questions',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData)
  }
};

const req = http.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    try {
      const result = JSON.parse(data);
      
      if (result.success) {
        console.log('✓ API请求成功！');
        console.log();
        console.log('生成的题目:');
        console.log('----------------------------------------');
        result.data.questions.forEach((q, i) => {
          console.log();
          console.log(`${i + 1}. ${q.question}`);
          q.options.forEach((opt, j) => {
            console.log(`   ${String.fromCharCode(65 + j)}. ${opt}`);
          });
          console.log(`   ✓ 正确答案: ${String.fromCharCode(65 + q.answer)}`);
          console.log(`   💡 解析: ${q.explanation}`);
        });
        console.log();
        console.log('----------------------------------------');
        console.log(`✓ 成功生成 ${result.data.questions.length} 道题目！`);
      } else {
        console.log('✗ API返回错误:', result.error);
      }
    } catch (e) {
      console.log('✗ 解析响应失败:', e);
      console.log('响应内容:', data);
    }
  });
});

req.on('error', (e) => {
  console.error('✗ 请求失败:', e);
  console.error();
  console.error('提示: 请确保后端服务已启动！');
  console.error('运行命令: cd server && npm start');
});

req.write(postData);
req.end();
