@echo off
REM AIMMS 2.O Database Setup Script for Windows
REM This script automatically creates the AIMMS2O database

echo.
echo ========================================
echo   AIMMS 2.O Database Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [INFO] Node.js found
echo [INFO] Initializing database...
echo.

REM Run the Node.js initialization script
node init-database-node.js

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo   Database setup completed successfully!
    echo ========================================
    echo.
) else (
    echo.
    echo ========================================
    echo   Database setup failed!
    echo ========================================
    echo.
)

pause

