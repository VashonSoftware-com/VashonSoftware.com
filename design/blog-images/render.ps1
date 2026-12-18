# Renders each <slug>.html here to public/images/blog/<slug>.png (1200x630) with headless Chrome.
# Usage: pwsh design/blog-images/render.ps1 [slug ...]   (no args = all)
param([string[]]$Slugs)
$here = $PSScriptRoot
$out = Join-Path $here '..\..\public\images\blog' | Resolve-Path -ErrorAction SilentlyContinue
if (-not $out) { $out = New-Item -ItemType Directory -Force (Join-Path $here '..\..\public\images\blog') }
$chrome = "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
$files = if ($Slugs) { $Slugs | ForEach-Object { Join-Path $here "$_.html" } } else { Get-ChildItem $here -Filter *.html | ForEach-Object FullName }
# Chrome gets a profile and TEMP that this run owns, deleted on the way out.
$run = Join-Path ([IO.Path]::GetTempPath()) "vs-blog-render-$PID-$(Get-Random)"
New-Item -ItemType Directory -Force $run | Out-Null
$oldTemp, $oldTmp = $env:TEMP, $env:TMP
$env:TEMP = $env:TMP = $run
try {
  foreach ($f in $files) {
    $slug = [IO.Path]::GetFileNameWithoutExtension($f)
    $png = Join-Path $out "$slug.png"
    $url = 'file:///' + ($f -replace '\\', '/')
    & $chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 `
      --allow-file-access-from-files "--user-data-dir=$run" --window-size=1200,630 --virtual-time-budget=3000 "--screenshot=$png" $url 2>&1 | Out-Null
    "$slug -> $png"
  }
} finally {
  $env:TEMP, $env:TMP = $oldTemp, $oldTmp
  foreach ($i in 1..20) {
    Remove-Item -Recurse -Force $run -ErrorAction SilentlyContinue
    if (-not (Test-Path $run)) { break }
    Start-Sleep -Milliseconds 500
  }
  if (Test-Path $run) { Write-Warning "Could not delete $run" }
}
