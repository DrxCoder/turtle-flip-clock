@echo off
title Install Turtle Desktop Shortcut
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-shortcut.ps1"
echo.
echo You can now launch Turtle anytime from the green turtle icon on your Desktop!
pause
