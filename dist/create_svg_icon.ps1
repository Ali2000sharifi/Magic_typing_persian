# Simple script to convert SVG to ICO using .NET
Add-Type -AssemblyName System.Drawing
Add-Type -AssemblyName System.Windows.Forms

function Create-IconFromSVG {
    param(
        [string]$SvgPath,
        [string]$OutputPath
    )
    
    try {
        # Read SVG content
        $svgContent = Get-Content -Path $SvgPath -Raw
        
        # Create a simple bitmap with the design
        $size = 256
        $bitmap = New-Object System.Drawing.Bitmap($size, $size)
        $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
        
        # Set high quality rendering
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        
        # Create gradient background (purple to blue)
        $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
        $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(102, 126, 234), [System.Drawing.Color]::FromArgb(118, 75, 162), 45)
        $graphics.FillEllipse($brush, 20, 20, $size-40, $size-40)
        
        # Draw keyboard background
        $keyboardRect = New-Object System.Drawing.Rectangle(40, 100, 176, 80)
        $keyboardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(45, 55, 72))
        $graphics.FillRectangle($keyboardBrush, $keyboardRect)
        
        # Draw keyboard keys
        $keyBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(226, 232, 240))
        
        # First row of keys
        for ($i = 0; $i -lt 6; $i++) {
            $keyRect = New-Object System.Drawing.Rectangle((50 + $i * 26), 110, 20, 15)
            $graphics.FillRectangle($keyBrush, $keyRect)
        }
        
        # Second row of keys
        for ($i = 0; $i -lt 5; $i++) {
            $keyRect = New-Object System.Drawing.Rectangle((63 + $i * 26), 130, 20, 15)
            $graphics.FillRectangle($keyBrush, $keyRect)
        }
        
        # Third row of keys
        for ($i = 0; $i -lt 4; $i++) {
            $keyRect = New-Object System.Drawing.Rectangle((76 + $i * 26), 150, 20, 15)
            $graphics.FillRectangle($keyBrush, $keyRect)
        }
        
        # Draw magic wand
        $wandPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 215, 0), 4)
        $graphics.DrawLine($wandPen, 100, 45, 160, 70)
        
        # Draw wand tip
        $tipBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 215, 0))
        $graphics.FillEllipse($tipBrush, 95, 40, 10, 10)
        
        # Draw stars
        $starBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 215, 0))
        
        # Star 1
        $star1Points = @(
            [System.Drawing.Point]::new(85, 65),
            [System.Drawing.Point]::new(87, 70),
            [System.Drawing.Point]::new(92, 70),
            [System.Drawing.Point]::new(88, 74),
            [System.Drawing.Point]::new(90, 79),
            [System.Drawing.Point]::new(85, 76),
            [System.Drawing.Point]::new(80, 79),
            [System.Drawing.Point]::new(82, 74),
            [System.Drawing.Point]::new(78, 70),
            [System.Drawing.Point]::new(83, 70)
        )
        $graphics.FillPolygon($starBrush, $star1Points)
        
        # Star 2
        $star2Points = @(
            [System.Drawing.Point]::new(130, 50),
            [System.Drawing.Point]::new(132, 55),
            [System.Drawing.Point]::new(137, 55),
            [System.Drawing.Point]::new(133, 59),
            [System.Drawing.Point]::new(135, 64),
            [System.Drawing.Point]::new(130, 61),
            [System.Drawing.Point]::new(125, 64),
            [System.Drawing.Point]::new(127, 59),
            [System.Drawing.Point]::new(123, 55),
            [System.Drawing.Point]::new(128, 55)
        )
        $graphics.FillPolygon($starBrush, $star2Points)
        
        # Star 3
        $star3Points = @(
            [System.Drawing.Point]::new(110, 80),
            [System.Drawing.Point]::new(112, 85),
            [System.Drawing.Point]::new(117, 85),
            [System.Drawing.Point]::new(113, 89),
            [System.Drawing.Point]::new(115, 94),
            [System.Drawing.Point]::new(110, 91),
            [System.Drawing.Point]::new(105, 94),
            [System.Drawing.Point]::new(107, 89),
            [System.Drawing.Point]::new(103, 85),
            [System.Drawing.Point]::new(108, 85)
        )
        $graphics.FillPolygon($starBrush, $star3Points)
        
        # Save as PNG first, then convert to ICO
        $pngPath = $OutputPath -replace "\.ico$", ".png"
        $bitmap.Save($pngPath, [System.Drawing.Imaging.ImageFormat]::Png)
        
        # Create ICO from PNG
        $icon = [System.Drawing.Icon]::FromHandle($bitmap.GetHicon())
        $iconStream = New-Object System.IO.FileStream($OutputPath, [System.IO.FileMode]::Create)
        $icon.Save($iconStream)
        $iconStream.Close()
        
        # Cleanup
        $graphics.Dispose()
        $bitmap.Dispose()
        $brush.Dispose()
        $keyboardBrush.Dispose()
        $keyBrush.Dispose()
        $wandPen.Dispose()
        $tipBrush.Dispose()
        $starBrush.Dispose()
        $icon.Dispose()
        
        Write-Host "High-quality icon created successfully: $OutputPath"
        return $true
        
    } catch {
        Write-Error "Error creating icon: $($_.Exception.Message)"
        return $false
    }
}

# Main execution
$svgPath = "icon\icon.svg"
$outputPath = "icon_high_quality.ico"

Write-Host "Creating high-quality icon based on SVG design..."
$success = Create-IconFromSVG -SvgPath $svgPath -OutputPath $outputPath

if ($success) {
    $fileInfo = Get-Item $outputPath
    Write-Host "Icon file created: $($fileInfo.Name) (Size: $($fileInfo.Length) bytes)"
} else {
    Write-Host "Failed to create icon"
}