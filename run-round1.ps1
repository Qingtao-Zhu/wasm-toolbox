$ErrorActionPreference = 'Continue'
$stage = 'D:\muse-trials-stage'
& (Join-Path $stage 'run-ask.ps1') -Brief 'D:\wasm-toolbox\BRIEF.md' -Cwd 'D:\wasm-toolbox' -Provider 'workbuddy' -Model 'hy4flash-free' -Out 'D:\wasm-toolbox\result-round1.txt' -TimeoutMs 7200000
"LAUNCHER_DONE $(Get-Date -Format o)" | Out-File -Append -FilePath 'D:\wasm-toolbox\result-round1.txt' -Encoding utf8
