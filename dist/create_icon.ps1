# Script to create a clean ICO file with keyboard and magic wand only
Add-Type -AssemblyName System.Drawing

# Create bitmap with multiple sizes for ICO
$sizes = @(16, 32, 48, 64, 128, 256)
$iconBitmaps = @()

foreach ($size in $sizes) {
    $bitmap = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
    
    # Set high quality rendering
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
    
    # Scale factors
    $scale = $size / 256.0
    
    # Create gradient background
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.Point(0, 0)),
        (New-Object System.Drawing.Point($size, $size)),
        [System.Drawing.Color]::FromArgb(102, 126, 234),
        [System.Drawing.Color]::FromArgb(118, 75, 162)
    )
    
    # Draw background circle
    $margin = [math]::Max(1, 8 * $scale)
    $circleSize = $size - (2 * $margin)
    $graphics.FillEllipse($brush, $margin, $margin, $circleSize, $circleSize)
    
    # Draw complete keyboard
    $keyboardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(45, 55, 72))
    $kbX = [math]::Round(30 * $scale)
    $kbY = [math]::Round(130 * $scale)
    $kbW = [math]::Round(196 * $scale)
    $kbH = [math]::Round(90 * $scale)
    $graphics.FillRectangle($keyboardBrush, $kbX, $kbY, $kbW, $kbH)
    
    # Draw complete keyboard keys
    $keyBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(226, 232, 240))
    $keySpacing = [math]::Round(18 * $scale)
    $keySize = [math]::Round(14 * $scale)
    $keyHeight = [math]::Round(12 * $scale)
    
    # First row - 10 keys
    for ($i = 0; $i -lt 10; $i++) {
        $keyX = $kbX + [math]::Round(10 * $scale) + ($i * $keySpacing)
        $keyY = $kbY + [math]::Round(10 * $scale)
        $graphics.FillRectangle($keyBrush, $keyX, $keyY, $keySize, $keyHeight)
    }
    
    # Second row - 9 keys (slightly offset)
    for ($i = 0; $i -lt 9; $i++) {
        $keyX = $kbX + [math]::Round(19 * $scale) + ($i * $keySpacing)
        $keyY = $kbY + [math]::Round(28 * $scale)
        $graphics.FillRectangle($keyBrush, $keyX, $keyY, $keySize, $keyHeight)
    }
    
    # Third row - 8 keys (more offset)
    for ($i = 0; $i -lt 8; $i++) {
        $keyX = $kbX + [math]::Round(28 * $scale) + ($i * $keySpacing)
        $keyY = $kbY + [math]::Round(46 * $scale)
        $graphics.FillRectangle($keyBrush, $keyX, $keyY, $keySize, $keyHeight)
     }
     
     # Fourth row - spacebar and smaller keys
     $spacebarX = $kbX + [math]::Round(50 * $scale)
     $spacebarY = $kbY + [math]::Round(64 * $scale)
     $spacebarW = [math]::Round(96 * $scale)
     $graphics.FillRectangle($keyBrush, $spacebarX, $spacebarY, $spacebarW, $keyHeight)
    
    # Draw magic wand
    $wandPen = New-Object System.Drawing.Pen([System.Drawing.Color]::Gold, [math]::Max(2, 5 * $scale))
    $wandPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $wandPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    
    $x1 = [math]::Round(70 * $scale)
    $y1 = [math]::Round(50 * $scale)
    $x2 = [math]::Round(150 * $scale)
    $y2 = [math]::Round(110 * $scale)
    $graphics.DrawLine($wandPen, $x1, $y1, $x2, $y2)
    
    # Draw magic wand tip (star)
    $wandBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::Gold)
    $starSize = [math]::Max(4, 16 * $scale)
    $graphics.FillEllipse($wandBrush, $x1 - $starSize/2, $y1 - $starSize/2, $starSize, $starSize)
    
    # Draw sparkles around wand
    if ($size -ge 32) {
        $sparkleSize = [math]::Max(2, 6 * $scale)
        $sparkle1X = $x1 + [math]::Round(20 * $scale)
        $sparkle1Y = $y1 - [math]::Round(10 * $scale)
        $graphics.FillEllipse($wandBrush, $sparkle1X, $sparkle1Y, $sparkleSize, $sparkleSize)
        
        $sparkle2X = $x2 - [math]::Round(15 * $scale)
        $sparkle2Y = $y2 + [math]::Round(15 * $scale)
        $graphics.FillEllipse($wandBrush, $sparkle2X, $sparkle2Y, $sparkleSize, $sparkleSize)
        
        $sparkle3X = $x1 + [math]::Round(40 * $scale)
        $sparkle3Y = $y1 + [math]::Round(5 * $scale)
        $sparkleSize2 = [math]::Max(1, 4 * $scale)
        $graphics.FillEllipse($wandBrush, $sparkle3X, $sparkle3Y, $sparkleSize2, $sparkleSize2)
    }
    
    $iconBitmaps += $bitmap
    $graphics.Dispose()
    $brush.Dispose()
    $keyboardBrush.Dispose()
    $keyBrush.Dispose()
    $wandPen.Dispose()
    $wandBrush.Dispose()
}

# Save the largest bitmap as ICO (Windows will handle multiple sizes)
$iconBitmaps[5].Save("icon_proper.ico", [System.Drawing.Imaging.ImageFormat]::Icon)

# Cleanup
foreach ($bmp in $iconBitmaps) {
    $bmp.Dispose()
}

Write-Host "Proper icon created as icon_proper.ico"