@echo off
title Fit Health - Windows Desktop Application
echo =========================================================================
echo                FIT HEALTH - WINDOWS DESKTOP RUNNER
echo       The Ultimate Gym Fitness Companion for the Health Conscious
echo =========================================================================
echo.

set APP_URL=https://fit-health-pr7d.vercel.app/

echo [1/1] Launching Fit Health (%APP_URL%) in Microsoft Edge...
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" --app=%APP_URL% --window-size=440,920 --user-data-dir="%TEMP%\FitHealthDesktop"
) else if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" (
    start "" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" --app=%APP_URL% --window-size=440,920 --user-data-dir="%TEMP%\FitHealthDesktop"
) else (
    start msedge %APP_URL%
)

echo.
echo =========================================================================
echo Fit Health is now open at: %APP_URL%
echo =========================================================================
