$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$staticRoot = Join-Path $projectRoot 'dist'
$downloadsPath = Join-Path $staticRoot 'downloads'
New-Item -ItemType Directory -Path $downloadsPath -Force | Out-Null
$portfolioFolders = Get-ChildItem -LiteralPath $staticRoot -Directory | Where-Object { $_.Name -match '^0[1-5]-' }
foreach ($portfolioFolder in $portfolioFolders) {
    Compress-Archive -LiteralPath $portfolioFolder.FullName -DestinationPath (Join-Path $downloadsPath ($portfolioFolder.Name + '.zip')) -Force
}
$bundlePaths = Get-ChildItem -LiteralPath $staticRoot | Where-Object { $_.Name -ne 'downloads' } | Select-Object -ExpandProperty FullName
Compress-Archive -LiteralPath $bundlePaths -DestinationPath (Join-Path $downloadsPath '5-portfolio-html-css.zip') -Force
Copy-Item -LiteralPath (Join-Path $downloadsPath '5-portfolio-html-css.zip') -Destination (Join-Path (Split-Path -Parent $projectRoot) '5-portfolio-html-css.zip') -Force
Get-ChildItem -LiteralPath $downloadsPath -File | Select-Object Name, Length
