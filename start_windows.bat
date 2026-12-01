@echo off
cd /d "%~dp0"
if not exist package.json (
  echo ERROR: package.json is missing from this folder.
  echo Please extract the FIXED ZIP and run this file from the extracted root folder.
  pause
  exit /b 1
)
echo Venus Creation Website - setup and start
echo --------------------------------------
node -v
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js LTS first: https://nodejs.org/
  pause
  exit /b 1
)
npm install
if errorlevel 1 (
  echo npm install failed. Check internet connection and Node.js installation.
  pause
  exit /b 1
)
npm run dev
pause
