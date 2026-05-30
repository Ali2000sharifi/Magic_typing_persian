# Script to check the icon of the exe file
Add-Type -AssemblyName System.Drawing

function Check-ExeIcon {
    param(
        [string]$ExePath
    )
    
    try {
        if (Test-Path $ExePath) {
            Write-Host "Checking icon for: $ExePath"
            
            # Extract icon from exe
            $icon = [System.Drawing.Icon]::ExtractAssociatedIcon($ExePath)
            
            if ($icon) {
                Write-Host "Icon found!"
                Write-Host "Icon size: $($icon.Width)x$($icon.Height)"
                Write-Host "Icon handle: $($icon.Handle)"
                
                # Save icon as PNG for verification
                $bitmap = $icon.ToBitmap()
                $outputPath = "extracted_icon.png"
                $bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
                
                Write-Host "Icon extracted and saved as: $outputPath"
                
                # Get file info
                $fileInfo = Get-Item $outputPath
                Write-Host "Extracted icon file size: $($fileInfo.Length) bytes"
                
                $icon.Dispose()
                $bitmap.Dispose()
                
                return $true
            } else {
                Write-Host "No icon found in the exe file"
                return $false
            }
        } else {
            Write-Host "File not found: $ExePath"
            return $false
        }
    } catch {
        Write-Error "Error checking icon: $($_.Exception.Message)"
        return $false
    }
}

# Check both exe files
Write-Host "=== Checking Main EXE Icon ==="
$mainExe = "dist\win-unpacked\Magic Typing Trainer.exe"
$result1 = Check-ExeIcon -ExePath $mainExe

Write-Host "`n=== Checking Setup EXE Icon ==="
$setupExe = "dist\Magic Typing Trainer Setup 1.0.0.exe"
$result2 = Check-ExeIcon -ExePath $setupExe

if ($result1 -or $result2) {
    Write-Host "`nIcon verification completed successfully!"
} else {
    Write-Host "`nIcon verification failed!"
}