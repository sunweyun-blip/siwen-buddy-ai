@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo 需要先安装 Node.js：https://nodejs.org
  echo 学员学习不必安装，直接双击「斯文Buddy AI伴学.html」即可。
  pause
  exit /b 1
)
node "构建工具\生成网站.mjs"
echo.
pause
