@echo off
cd /d "C:\Users\jacks\Music\shoprotate"

REM Initialize npm project if package.json doesn't exist
if not exist package.json (
    echo Initializing npm project...
    npm init -y
)

REM Install fastify
echo Installing fastify...
npm install fastify

echo Fastify installation complete.
pause
