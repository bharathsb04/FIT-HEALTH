@echo off
title Fit Health - Ultimate Gym Fitness Companion
echo =========================================================================
echo               FIT HEALTH - FULL STACK MOBILE APPLICATION
echo       The Ultimate Gym Fitness Companion for the Health Conscious
echo                     (BCA Final Project Submission)
echo =========================================================================
echo.

echo [1/2] Launching Backend Server on port 5000...
start "Fit Health - Backend API (Port 5000)" cmd /k "cd backend && npm.cmd run start"

timeout /t 3 /nobreak >nul

echo [2/2] Launching Frontend Mobile App on port 3000...
start "Fit Health - Mobile Client (Port 3000)" cmd /k "cd frontend && npm.cmd run dev"

echo.
echo =========================================================================
echo Fit Health Application Ready!
echo   * Live Production App:               https://fit-health-pr7d.vercel.app/
echo   * Production Health API:             https://fit-health-pr7d.vercel.app/api/health
echo   * Local Backend Port:                %PORT% (5000) / Local Dev Client: 3000
echo =========================================================================
echo.
pause
