@echo off
chcp 65001 >nul
title ADMIN CONSOLE - Quan Tri CSDL Lich Su The Gioi (Port 5174)
cd /d "%~dp0"
npm run dev:admin
if errorlevel 1 pause
