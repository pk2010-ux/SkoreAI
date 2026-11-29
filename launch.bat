@echo off
title SkoreAI Launcher
cd /d "%~dp0"

:: Ensure Electron runs as desktop app, not as node
set ELECTRON_RUN_AS_NODE=

echo ==============================================
echo           Launching SkoreAI
echo ==============================================
echo.
echo Hotkeys:
echo   Ctrl + Alt + S : Toggle Window Show / Hide
echo   Ctrl + Alt + C : Instant Screen Snap ^& Solve
echo   Ctrl + Alt + H : Panic Boss Key (Instant Hide)
echo.

npm run start
