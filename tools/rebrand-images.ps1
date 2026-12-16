# Applies the pixel edits planned by tools/rebrand-images.mjs to User Guide
# screenshots: draws the OneGPS logo over the source logo, replaces "Pilot"
# wording with "OneGPS", and pixelates Cyrillic words.
#
# Usage (from tools/rebrand-images.mjs, one process per batch):
#   powershell -File tools/rebrand-images.ps1 -Manifest <manifest.json>
#
# The manifest is JSON: { quality, results, marker, jobs: [ { file, name, ops } ] }
# where each op is one of
#   { type: 'logo',     x, y, w, h, maxW, bg }
#   { type: 'text',     x, y, w, h, tx, ty, th, maxW, bg, color, bold, text }
# x/y/w/h is the area painted over; tx/ty/th are the original letters' left
# edge, top and cap height. `maxW` is how far the drawing may extend right of
# x (logo) or tx (text) over plain background.
#   { type: 'badge',    x, y, w, h, bg }   (the pin of a stacked logo)
#   { type: 'shift',    x, y, w, h, dx, bg } (move the rest of a line right
#                                             to make room for a longer word)
#   { type: 'pixelate', x, y, w, h }
# The script rewrites each `file` in place (JPEG, `quality`), writes
# "<name>|ok" or "<name>|error|<message>" per job to `results`, and writes
# `marker` last (see tools/resize-images.ps1 for why a marker is used).

param(
    [Parameter(Mandatory = $true)]
    [string]$Manifest
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$data = Get-Content -LiteralPath $Manifest -Raw -Encoding UTF8 | ConvertFrom-Json
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$encoder = New-Object System.Drawing.Imaging.EncoderParameters 1
$encoder.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [int64]$data.quality)

# Brand values from src/style.css (--bg-primary, --accent-gold, --font-heading).
$navy = [System.Drawing.ColorTranslator]::FromHtml('#00172D')
$gold = [System.Drawing.ColorTranslator]::FromHtml('#E6AC03')
$installed = (New-Object System.Drawing.Text.InstalledFontCollection).Families | ForEach-Object { $_.Name }
function Select-Font([string[]]$candidates) {
    foreach ($name in $candidates) { if ($installed -contains $name) { return $name } }
    return 'Arial'
}
$brandFont = Select-Font @('Montserrat', 'Segoe UI', 'Arial')
$uiFont = Select-Font @('Segoe UI', 'Arial')

function Get-TextSize($graphics, [string]$text, $font) {
    $format = [System.Drawing.StringFormat]::GenericTypographic
    return $graphics.MeasureString($text, $font, [System.Drawing.PointF]::Empty, $format)
}

function Draw-Text($graphics, [string]$text, $font, $color, [single]$x, [single]$y) {
    $brush = New-Object System.Drawing.SolidBrush $color
    try {
        $graphics.DrawString($text, $font, $brush, $x, $y, [System.Drawing.StringFormat]::GenericTypographic)
    } finally { $brush.Dispose() }
}

function Fill-Box($graphics, $op, $color) {
    $brush = New-Object System.Drawing.SolidBrush $color
    try { $graphics.FillRectangle($brush, [int]$op.x, [int]$op.y, [int]$op.w, [int]$op.h) } finally { $brush.Dispose() }
}

# The site header logo (src/components/Navbar.vue): a gold rounded badge with
# a navy "O", then "One" + gold "GPS". On the light app bar of the screenshots
# "One" is drawn in navy instead of the header's white.
# The gold "O" badge of the header logo, `$side` px square at ($x, $y).
function Draw-Badge($graphics, [single]$x, [single]$y, [single]$side) {
    $radius = [single][Math]::Max(1, $side * 4 / 32)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $radius * 2
    $path.AddArc($x, $y, $d, $d, 180, 90)
    $path.AddArc($x + $side - $d, $y, $d, $d, 270, 90)
    $path.AddArc($x + $side - $d, $y + $side - $d, $d, $d, 0, 90)
    $path.AddArc($x, $y + $side - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    $brush = New-Object System.Drawing.SolidBrush $gold
    try { $graphics.FillPath($brush, $path) } finally { $brush.Dispose(); $path.Dispose() }

    $bold = [System.Drawing.FontStyle]::Bold
    $badgeFont = New-Object System.Drawing.Font($brandFont, [single]($side * 0.55), $bold, [System.Drawing.GraphicsUnit]::Pixel)
    try {
        $size = Get-TextSize $graphics 'O' $badgeFont
        Draw-Text $graphics 'O' $badgeFont $navy ($x + ($side - $size.Width) / 2) ($y + ($side - $size.Height) / 2)
    } finally { $badgeFont.Dispose() }
}

function Draw-Logo($graphics, $op) {
    Fill-Box $graphics $op ([System.Drawing.ColorTranslator]::FromHtml($op.bg))
    $h = [single]$op.h
    $side = [single]($h * 14 / 16)
    $x = [single]$op.x + $h / 16
    $y = [single]$op.y + ($h - $side) / 2
    Draw-Badge $graphics $x $y $side
    $bold = [System.Drawing.FontStyle]::Bold

    # Word mark: as large as fits the remaining width, at most the header's
    # text/badge proportion (1.3rem text next to a 32 px badge).
    $textX = $x + $side + $side * 0.25
    $available = [single]$op.x + [single]$op.maxW - $textX - 1
    $em = [single]($side * 20.8 / 32)
    $font = New-Object System.Drawing.Font($brandFont, $em, $bold, [System.Drawing.GraphicsUnit]::Pixel)
    $width = (Get-TextSize $graphics 'OneGPS' $font).Width
    if ($width -gt $available -and $available -gt 0) {
        $font.Dispose()
        $em = [single]($em * $available / $width)
        $font = New-Object System.Drawing.Font($brandFont, $em, $bold, [System.Drawing.GraphicsUnit]::Pixel)
    }
    try {
        $one = Get-TextSize $graphics 'One' $font
        $textY = $y + ($side - $one.Height) / 2
        Draw-Text $graphics 'One' $font $navy $textX $textY
        Draw-Text $graphics 'GPS' $font $gold ($textX + $one.Width) $textY
    } finally { $font.Dispose() }
}

# Replacement word in the sampled text colour, with the cap height and
# baseline of the original letters. "OneGPS" is wider than "Pilot": when it
# would run into the next word it is first narrowed (down to 62 % width, which
# keeps it legible at screenshot sizes) and only then made smaller.
function Draw-Word($graphics, $op) {
    Fill-Box $graphics $op ([System.Drawing.ColorTranslator]::FromHtml($op.bg))
    $style = if ($op.bold) { [System.Drawing.FontStyle]::Bold } else { [System.Drawing.FontStyle]::Regular }
    $capHeight = [single]([Math]::Max(3, $op.th))
    # UI fonts (Segoe UI, Arial) have a cap height of about 0.7 em
    $em = [single]($capHeight / 0.7)
    $maxWidth = [single]($op.maxW - 1)
    $font = New-Object System.Drawing.Font($uiFont, $em, $style, [System.Drawing.GraphicsUnit]::Pixel)
    $width = (Get-TextSize $graphics $op.text $font).Width
    $narrow = [single]1
    if ($width -gt $maxWidth) { $narrow = [single][Math]::Max(0.62, $maxWidth / $width) }
    if ($width * $narrow -gt $maxWidth) {
        $font.Dispose()
        $em = [single]($em * $maxWidth / ($width * $narrow))
        $font = New-Object System.Drawing.Font($uiFont, $em, $style, [System.Drawing.GraphicsUnit]::Pixel)
    }
    try {
        $ff = $font.FontFamily
        $ascent = $em * $ff.GetCellAscent($style) / $ff.GetEmHeight($style)
        $baseline = [single]$op.ty + [single]$op.th
        $graphics.TranslateTransform([single]$op.tx, $baseline - $ascent)
        $graphics.ScaleTransform($narrow, 1)
        Draw-Text $graphics $op.text $font ([System.Drawing.ColorTranslator]::FromHtml($op.color)) 0 0
    } finally {
        $graphics.ResetTransform()
        $font.Dispose()
    }
}

# Moves a strip of the image `dx` px to the right and fills the gap it leaves.
function Shift-Strip($bitmap, $graphics, $op) {
    $source = New-Object System.Drawing.Rectangle ([int]$op.x), ([int]$op.y), ([int]$op.w), ([int]$op.h)
    $strip = $bitmap.Clone($source, $bitmap.PixelFormat)
    try {
        Fill-Box $graphics $op ([System.Drawing.ColorTranslator]::FromHtml($op.bg))
        $graphics.DrawImageUnscaled($strip, [int]$op.x + [int]$op.dx, [int]$op.y)
    } finally { $strip.Dispose() }
}

# Pixelate by shrinking the region to a few blocks per line height and
# scaling it back up without smoothing.
function Pixelate($bitmap, $graphics, $op) {
    $rect = New-Object System.Drawing.Rectangle ([int]$op.x), ([int]$op.y), ([int]$op.w), ([int]$op.h)
    $block = [Math]::Max(2, [int]($op.h / 3))
    $sw = [Math]::Max(1, [int]($rect.Width / $block))
    $sh = [Math]::Max(1, [int]($rect.Height / $block))
    $small = New-Object System.Drawing.Bitmap $sw, $sh
    try {
        $sg = [System.Drawing.Graphics]::FromImage($small)
        try {
            $sg.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBilinear
            $sg.DrawImage($bitmap, (New-Object System.Drawing.Rectangle 0, 0, $sw, $sh), $rect, [System.Drawing.GraphicsUnit]::Pixel)
        } finally { $sg.Dispose() }
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
        $graphics.DrawImage($small, $rect, (New-Object System.Drawing.Rectangle 0, 0, $sw, $sh), [System.Drawing.GraphicsUnit]::Pixel)
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Default
    } finally { $small.Dispose() }
}

$lines = New-Object System.Collections.Generic.List[string]
foreach ($job in $data.jobs) {
    try {
        # Load through a copy so the source file is not locked while it is rewritten.
        $source = [System.Drawing.Image]::FromFile($job.file)
        try {
            $bitmap = New-Object System.Drawing.Bitmap $source.Width, $source.Height, ([System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
            $copy = [System.Drawing.Graphics]::FromImage($bitmap)
            try { $copy.DrawImage($source, 0, 0, $source.Width, $source.Height) } finally { $copy.Dispose() }
        } finally { $source.Dispose() }

        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
                $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
                # pixelate first so later drawing is never pixelated by an overlapping box
                foreach ($op in ($job.ops | Where-Object { $_.type -eq 'pixelate' })) { Pixelate $bitmap $graphics $op }
                # move line remainders before the words that need their room are drawn
                foreach ($op in ($job.ops | Where-Object { $_.type -eq 'shift' })) { Shift-Strip $bitmap $graphics $op }
                foreach ($op in $job.ops) {
                    switch ($op.type) {
                        'logo' { Draw-Logo $graphics $op }
                        'text' { Draw-Word $graphics $op }
                        'badge' {
                            Fill-Box $graphics $op ([System.Drawing.ColorTranslator]::FromHtml($op.bg))
                            $side = [single]([Math]::Min($op.w, $op.h) * 0.88)
                            Draw-Badge $graphics ([single]$op.x + ($op.w - $side) / 2) ([single]$op.y + ($op.h - $side) / 2) $side
                        }
                        'pixelate' { }
                        'shift' { }
                        default { throw "unknown op '$($op.type)'" }
                    }
                }
            } finally { $graphics.Dispose() }

            $temp = "$($job.file).tmp"
            $bitmap.Save($temp, $codec, $encoder)
        } finally { $bitmap.Dispose() }
        Move-Item -LiteralPath $temp -Destination $job.file -Force
        $lines.Add("$($job.name)|ok")
    } catch {
        $lines.Add("$($job.name)|error|$($_.Exception.Message -replace '\r?\n', ' ')")
    }
}

$lines | Set-Content -LiteralPath $data.results -Encoding utf8
Set-Content -LiteralPath $data.marker -Value 'done' -Encoding ascii
