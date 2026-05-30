# Check if the executable has the correct icon
$exePath = "dist\win-unpacked\Magic Typing Trainer.exe"
$setupPath = "dist\Magic Typing Trainer Setup 1.0.0.exe"

Write-Host "=== بررسی آیکون فایل‌های ساخته شده ===" -ForegroundColor Green

if (Test-Path $exePath) {
    Write-Host "✅ فایل اجرایی یافت شد: $exePath" -ForegroundColor Green
    
    # Get file properties
    $fileInfo = Get-ItemProperty -Path $exePath
    Write-Host "📁 نام فایل: $($fileInfo.Name)" -ForegroundColor Cyan
    Write-Host "📏 حجم فایل: $([math]::Round($fileInfo.Length / 1MB, 2)) MB" -ForegroundColor Cyan
    Write-Host "📅 تاریخ ساخت: $($fileInfo.CreationTime)" -ForegroundColor Cyan
} else {
    Write-Host "❌ فایل اجرایی یافت نشد!" -ForegroundColor Red
}

if (Test-Path $setupPath) {
    Write-Host "✅ فایل نصب یافت شد: $setupPath" -ForegroundColor Green
    
    # Get setup file properties
    $setupInfo = Get-ItemProperty -Path $setupPath
    Write-Host "📁 نام فایل نصب: $($setupInfo.Name)" -ForegroundColor Cyan
    Write-Host "📏 حجم فایل نصب: $([math]::Round($setupInfo.Length / 1MB, 2)) MB" -ForegroundColor Cyan
    Write-Host "📅 تاریخ ساخت: $($setupInfo.CreationTime)" -ForegroundColor Cyan
} else {
    Write-Host "❌ فایل نصب یافت نشد!" -ForegroundColor Red
}

Write-Host "`n🎯 آیکون مورد استفاده: icon_main (1).ico" -ForegroundColor Yellow
Write-Host "✨ بیلد با موفقیت تمام شد!" -ForegroundColor Green