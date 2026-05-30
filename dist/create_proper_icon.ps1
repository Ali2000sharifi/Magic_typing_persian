Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

# Create a 256x256 bitmap
$bitmap = New-Object System.Drawing.Bitmap(256, 256)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)

# Set high quality rendering
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

# Clear with transparent background
$graphics.Clear([System.Drawing.Color]::Transparent)

# Create gradient background
$gradientBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    [System.Drawing.Point]::new(0, 0),
    [System.Drawing.Point]::new(256, 256),
    [System.Drawing.Color]::FromArgb(255, 45, 55, 72),
    [System.Drawing.Color]::FromArgb(255, 99, 102, 241)
)
$graphics.FillRectangle($gradientBrush, 0, 0, 256, 256)

# Draw keyboard base
$keyboardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 75, 85, 99))
$graphics.FillRectangle($keyboardBrush, 40, 120, 176, 80)

# Draw keyboard keys (4 rows)
$keyBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 229, 231, 235))

# Row 1 - Numbers
for ($i = 0; $i -lt 10; $i++) {
    $x = 50 + ($i * 16)
    $graphics.FillRectangle($keyBrush, $x, 130, 12, 12)
}

# Row 2 - QWERTY
for ($i = 0; $i -lt 10; $i++) {
    $x = 55 + ($i * 15)
    $graphics.FillRectangle($keyBrush, $x, 145, 12, 12)
}

# Row 3 - ASDF
for ($i = 0; $i -lt 9; $i++) {
    $x = 60 + ($i * 15)
    $graphics.FillRectangle($keyBrush, $x, 160, 12, 12)
}

# Row 4 - ZXCV
for ($i = 0; $i -lt 7; $i++) {
    $x = 70 + ($i * 15)
    $graphics.FillRectangle($keyBrush, $x, 175, 12, 12)
}

# Spacebar
$graphics.FillRectangle($keyBrush, 80, 185, 96, 10)

# Draw magic wand
$wandPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 251, 191, 36), 4)
$graphics.DrawLine($wandPen, 160, 60, 200, 100)

# Draw wand tip (star)
$starBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))
$starPoints = @(
    [System.Drawing.Point]::new(200, 90),
    [System.Drawing.Point]::new(205, 100),
    [System.Drawing.Point]::new(215, 100),
    [System.Drawing.Point]::new(207, 108),
    [System.Drawing.Point]::new(210, 118),
    [System.Drawing.Point]::new(200, 112),
    [System.Drawing.Point]::new(190, 118),
    [System.Drawing.Point]::new(193, 108),
    [System.Drawing.Point]::new(185, 100),
    [System.Drawing.Point]::new(195, 100)
)
$graphics.FillPolygon($starBrush, $starPoints)

# Add sparkles
$sparkleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
$graphics.FillEllipse($sparkleBrush, 180, 70, 4, 4)
$graphics.FillEllipse($sparkleBrush, 170, 85, 3, 3)
$graphics.FillEllipse($sparkleBrush, 190, 75, 3, 3)

# Save as standard ICO using built-in .NET method
$icon = [System.Drawing.Icon]::FromHandle($bitmap.GetHicon())
$fileStream = [System.IO.File]::Create("icon_standard.ico")
$icon.Save($fileStream)
$fileStream.Close()

# Cleanup
$graphics.Dispose()
$bitmap.Dispose()
$gradientBrush.Dispose()
$keyboardBrush.Dispose()
$keyBrush.Dispose()
$wandPen.Dispose()
$starBrush.Dispose()
$sparkleBrush.Dispose()

Write-Host "Standard ICO icon created successfully: icon_standard.ico"