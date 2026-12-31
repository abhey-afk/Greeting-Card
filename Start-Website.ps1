$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$previewUrl = 'http://127.0.0.1:5177'
if (-not (Test-Path -LiteralPath (Join-Path $projectRoot 'node_modules/vite/bin/vite.js'))) {
    Push-Location $projectRoot
    try { & npm.cmd ci; if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' } }
    finally { Pop-Location }
}
$available = $false
try { $response = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 2; $available = $response.Content -match 'New Year magic' } catch {}
if (-not $available) {
    $nodeExecutable = (Get-Command node.exe).Source
    Start-Process -FilePath $nodeExecutable -ArgumentList @('node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5177', '--strictPort') -WorkingDirectory $projectRoot -WindowStyle Hidden
    for ($attempt = 0; $attempt -lt 20; $attempt++) {
        Start-Sleep -Milliseconds 500
        try { $response = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 1; if ($response.Content -match 'New Year magic') { $available = $true; break } } catch {}
    }
}
if (-not $available) { throw 'Preview could not start. Run npm run dev from this folder and open the URL it prints.' }
Start-Process $previewUrl
