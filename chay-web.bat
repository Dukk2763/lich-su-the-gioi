@echo off
chcp 65001 >nul
title CHRONOS & STRATEGOS - Lich Su The Gioi (PostgreSQL: world_history)
cd /d "%~dp0"
npm run dev -- --host --port 5173
if errorlevel 1 pause
