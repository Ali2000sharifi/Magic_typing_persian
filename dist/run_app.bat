@echo off
title نرم‌افزار تایپ - Typing App
color 0A

echo ========================================
echo       نرم‌افزار تایپ - Typing App
echo ========================================
echo.
echo در حال راه‌اندازی سرور محلی...
echo Starting local server...
echo.

REM بررسی وجود Python
python --version >nul 2>&1
if errorlevel 1 (
    echo خطا: Python نصب نشده است!
    echo Error: Python is not installed!
    pause
    exit /b 1
)

echo Python پیدا شد - Python found
echo.

REM شروع سرور در پس‌زمینه
echo شروع سرور روی پورت 8000...
echo Starting server on port 8000...
start /min python -m http.server 8000

REM انتظار برای راه‌اندازی سرور
timeout /t 3 /nobreak >nul

echo.
echo سرور آماده است! - Server is ready!
echo آدرس: http://localhost:8000
echo Address: http://localhost:8000
echo.

REM باز کردن مرورگر
echo باز کردن مرورگر...
echo Opening browser...
start http://localhost:8000

echo.
echo نرم‌افزار در مرورگر باز شد!
echo App opened in browser!
echo.
echo برای بستن این پنجره، هر کلیدی را فشار دهید
echo Press any key to close this window
pause >nul