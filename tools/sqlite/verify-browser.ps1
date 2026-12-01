$ErrorActionPreference = 'Stop'
$root = 'D:\wasm-toolbox'
$port = 8123
$python = (Get-Command python -ErrorAction SilentlyContinue).Source
if (-not $python) { $python = (Get-Command py -ErrorAction SilentlyContinue).Source }
if (-not $python) { Write-Output 'PY_NOT_FOUND'; exit 2 }
$proc = Start-Process -FilePath $python -ArgumentList @('-m','http.server',$port,'--directory',$root) -PassThru -WindowStyle Hidden
try {
  Start-Sleep -Milliseconds 1200
  $base = "http://127.0.0.1:$port/tools/sqlite"
  $paths = @('/index.html','/app.js','/vendor/sqlite3.js','/vendor/sqlite-wasm.wasm','/vendor/sqlite3-worker1.js','/vendor/sqlite3-opfs-async-proxy.js')
  $allOk = $true
  foreach ($p in $paths) {
    try {
      $r = Invoke-WebRequest -Uri ($base + $p) -Method Head -UseBasicParsing -TimeoutSec 10
      '{0} {1} bytes={2} type={3}' -f $r.StatusCode, $p, $r.Headers['Content-Length'], $r.Headers['Content-Type']
      if ($r.StatusCode -ne 200) { $allOk = $false }
    } catch {
      'ERR {0}: {1}' -f $p, $_.Exception.Message
      $allOk = $false
    }
  }
  if ($allOk) { Write-Output 'HTTP_CHECK_OK' } else { Write-Output 'HTTP_CHECK_FAIL' }
} finally {
  try { Stop-Process -Id $proc.Id -Force } catch {}
}
