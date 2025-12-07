@echo off
echo ========================================
echo AIMMS Cleanup Script
echo ========================================
echo.

echo Checking for duplicate folders...
echo.

if exist "aimms-sms-platform" (
    echo Found: aimms-sms-platform (duplicate)
    echo Attempting to remove...
    rmdir /S /Q "aimms-sms-platform" 2>nul
    if exist "aimms-sms-platform" (
        echo ⚠️ Could not remove aimms-sms-platform
        echo Please close all programs and try again, or delete manually
    ) else (
        echo ✅ Removed aimms-sms-platform
    )
) else (
    echo ✅ No duplicate aimms-sms-platform folder
)

echo.

if exist "server\src" (
    echo Found: server\src (duplicate)
    echo Attempting to remove...
    rmdir /S /Q "server\src" 2>nul
    if exist "server\src" (
        echo ⚠️ Could not remove server\src
        echo Please close all programs and try again, or delete manually
    ) else (
        echo ✅ Removed server\src
    )
) else (
    echo ✅ No duplicate server\src folder
)

echo.
echo ========================================
echo Cleanup Complete
echo ========================================
pause
