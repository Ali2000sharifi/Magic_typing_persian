@echo off
echo شروع سرور محلی برای نرم‌افزار تایپ...
echo Starting local server for Typing App...
echo.
echo سرور در حال اجرا است روی آدرس: http://localhost:8000
echo Server is running on: http://localhost:8000
echo.
echo برای بستن سرور Ctrl+C را فشار دهید
echo Press Ctrl+C to stop the server
echo.

REM شروع سرور Python
python -m http.server 8000

pause