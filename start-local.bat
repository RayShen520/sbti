@echo off
setlocal
cd /d "%~dp0"
echo [SBTI] Starting local demo server...
echo [SBTI] URL: http://127.0.0.1:8080/index.html
start "" http://127.0.0.1:8080/index.html
python -m http.server 8080
