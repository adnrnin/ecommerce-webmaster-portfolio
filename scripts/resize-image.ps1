param(
    [string]$sourcePath,
    [string]$targetPath,
    [int]$width = 1600,
    [int]$height = 1200
)

Add-Type -AssemblyName System.Drawing

$srcImage = [System.Drawing.Image]::FromFile($sourcePath)
$destBitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($destBitmap)

$graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

$rect = New-Object System.Drawing.Rectangle(0, 0, $width, $height)
$graphics.DrawImage($srcImage, $rect)

$graphics.Dispose()
$srcImage.Dispose()

# Ensure directory exists
$dir = [System.IO.Path]::GetDirectoryName($targetPath)
if (-not (Test-Path $dir)) {
    New-Item -ItemType Directory -Path $dir -Force | Out-Null
}

if ($targetPath.EndsWith(".jpg") -or $targetPath.EndsWith(".jpeg")) {
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
    $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]95)
    $destBitmap.Save($targetPath, $codec, $encoderParams)
    $encoderParams.Dispose()
} elseif ($targetPath.EndsWith(".png")) {
    $destBitmap.Save($targetPath, [System.Drawing.Imaging.ImageFormat]::Png)
} else {
    $destBitmap.Save($targetPath)
}

$destBitmap.Dispose()
Write-Output "Saved: $targetPath ($width x $height)"
