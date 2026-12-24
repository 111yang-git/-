@echo off
chcp 65001 >nul
cd /d %~dp0
echo Starting WSG backend (8090) and frontend (5173)...
start "WSG-Backend" cmd /k "cd server && java -jar target\wsg-server-0.1.0.jar"
start "WSG-Frontend" cmd /k "set "TMP=%~dp0.tmp" && set "TMPDIR=%~dp0.tmp" && npm run dev"
echo Backend:  http://localhost:8090
echo Frontend: http://localhost:5173
echo Admin:    http://localhost:5173/#/admin
echo AI:       http://localhost:5173/#/generate
if defined DEEPSEEK_API_KEY (echo AI key: configured) else (echo AI key: NOT set - set DEEPSEEK_API_KEY to enable real generation)
timeout /t 3 >nul
