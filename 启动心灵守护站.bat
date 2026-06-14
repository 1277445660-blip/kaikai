@echo off
chcp 65001 >nul
cd /d "%~dp0mind-guardian"
echo 🧠 心灵守护站正在启动...
echo.
start http://localhost:4173
npx vite preview --host
pause
