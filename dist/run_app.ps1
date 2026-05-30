# نرم‌افزار تایپ - Typing App Runner
# PowerShell Script to run the Typing App

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "       نرم‌افزار تایپ - Typing App" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# بررسی وجود Python
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✓ Python پیدا شد: $pythonVersion" -ForegroundColor Green
    Write-Host "✓ Python found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ خطا: Python نصب نشده است!" -ForegroundColor Red
    Write-Host "✗ Error: Python is not installed!" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "🚀 در حال راه‌اندازی سرور..." -ForegroundColor Yellow
Write-Host "🚀 Starting server..." -ForegroundColor Yellow

# بررسی اینکه آیا پورت 8000 آزاد است
$port = 8000
$tcpConnection = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($tcpConnection) {
    Write-Host "⚠️  پورت $port در حال استفاده است. سعی در استفاده از پورت دیگر..." -ForegroundColor Yellow
    Write-Host "⚠️  Port $port is in use. Trying another port..." -ForegroundColor Yellow
    $port = 8001
}

# شروع سرور
$serverJob = Start-Job -ScriptBlock {
    param($port, $path)
    Set-Location $path
    python -m http.server $port
} -ArgumentList $port, (Get-Location).Path

# انتظار برای راه‌اندازی سرور
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "✅ سرور آماده است!" -ForegroundColor Green
Write-Host "✅ Server is ready!" -ForegroundColor Green
Write-Host "📍 آدرس: http://localhost:$port" -ForegroundColor Cyan
Write-Host "📍 Address: http://localhost:$port" -ForegroundColor Cyan
Write-Host ""

# باز کردن مرورگر
Write-Host "🌐 باز کردن مرورگر..." -ForegroundColor Yellow
Write-Host "🌐 Opening browser..." -ForegroundColor Yellow
Start-Process "http://localhost:$port"

Write-Host ""
Write-Host "🎉 نرم‌افزار در مرورگر باز شد!" -ForegroundColor Green
Write-Host "🎉 App opened in browser!" -ForegroundColor Green
Write-Host ""
Write-Host "💡 برای بستن سرور، این پنجره را ببندید" -ForegroundColor Yellow
Write-Host "💡 To stop the server, close this window" -ForegroundColor Yellow
Write-Host ""

# انتظار برای بستن
try {
    Read-Host "Press Enter to stop the server and exit"
} finally {
    # بستن سرور
    Stop-Job $serverJob -ErrorAction SilentlyContinue
    Remove-Job $serverJob -ErrorAction SilentlyContinue
    Write-Host "🛑 سرور بسته شد - Server stopped" -ForegroundColor Red
}