@echo off
title Prospectly - build
where node >nul 2>nul || (echo Install Node.js first: https://nodejs.org & pause & exit /b 1)
call npm install
call npm run dist
echo.
echo Done! Your files are in the "dist" folder (Prospectly Setup.exe and Prospectly.exe).
pause
