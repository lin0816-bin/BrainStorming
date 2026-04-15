@echo off
echo ========================================
echo   学习英雄 - 后端服务启动
echo ========================================
echo.
cd server
echo [1/2] 检查环境变量...
if exist .env (
    echo ✓ .env 文件存在
) else (
    echo ✗ .env 文件不存在！
    pause
    exit /b 1
)
echo.
echo [2/2] 启动后端服务...
echo.
echo 服务地址: http://localhost:3000
echo.
echo 按 Ctrl+C 可以停止服务
echo ========================================
echo.
npm start
