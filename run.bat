@echo off
cls
chcp 65001 >nul

color 0F

echo.
echo ================================
echo       Shop Rotator Server Starting
echo ================================
echo.

echo Starting at: %date% %time%
echo.

cd /d "C:\Users\jacks\Music\shoprotate"

:: Check for item.json presence
if exist item.json (
    echo Found item.json file.
) else (
    echo WARNING: item.json NOT found in %cd% - Please check!
)

:: Check Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH!
    pause
    exit /b
) else (
    echo Node.js found.
)

echo.
echo Running main.js with Node.js...
echo.

node main.js

echo.
echo ================================
echo       Server stopped or exited
echo ================================
echo.

pause
