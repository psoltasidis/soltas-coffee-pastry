# =========================================================
# Soltas Dynamic Cake Gallery Auto-Updater (update-cakes.ps1)
# Drop any cake photos (.jpg, .jpeg, .png, .webp) into ./images/cakes/
# Optional filename tip: "2026-12-29_Spiderman-Birthday-Cake.jpg"
# Otherwise it automatically uses each photo's LastWriteTime date!
# =========================================================

$cakesDir = Join-Path $PSScriptRoot "images\cakes"
New-Item -ItemType Directory -Force -Path $cakesDir | Out-Null

$files = Get-ChildItem -Path $cakesDir -File | Where-Object {
  $_.Extension -match '^\.(jpg|jpeg|png|webp|avif)$'
} | Sort-Object LastWriteTime -Descending

if ($files.Count -eq 0) {
  Write-Host "No photos found in images/cakes/ yet. Drop your new cake photos into images/cakes/ and run this script again!" -ForegroundColor Yellow
  exit
}

$entries = @()
foreach ($f in $files) {
  $base = [System.IO.Path]::GetFileNameWithoutExtension($f.Name)
  $dateStr = $f.LastWriteTime.ToString("yyyy-MM-dd")
  $cleanTitle = $base

  if ($base -match '^(\d{4}-\d{2}-\d{2})[_ -]+(.+)$') {
    $dateStr = $Matches[1]
    $cleanTitle = $Matches[2]
  }
  $cleanTitle = ($cleanTitle -replace '[_-]+', ' ').Trim()
  $relPath = "images/cakes/" + $f.Name
  $safeTitle = $cleanTitle -replace '"', '\"'
  $safeId = "cake-" + ($f.Name -replace '[^a-zA-Z0-9_-]', '-')

  $entry = @"
  {
    id: "$safeId",
    date: "$dateStr",
    tag: "BESPOKE CAKE",
    src: "$relPath",
    title: { el: "$safeTitle", en: "$safeTitle" },
    caption: { el: "$safeTitle — Soltas Coffee & Pastry", en: "$safeTitle — Soltas Coffee & Pastry" }
  }
"@
  $entries += $entry
}

$jsContent = "window.SOLTAS_CAKES = [`r`n" + ($entries -join ",`r`n") + "`r`n];`r`n"
$outPath = Join-Path $PSScriptRoot "cakes.js"
[System.IO.File]::WriteAllText($outPath, $jsContent, [System.Text.UTF8Encoding]::new($false))

Write-Host "Updated cakes.js with $($files.Count) cake photo(s), sorted NEWEST FIRST!" -ForegroundColor Green
