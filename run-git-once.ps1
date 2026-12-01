$ErrorActionPreference = 'Continue'
Set-Location 'D:\wasm-toolbox'
$log = 'D:\wasm-toolbox\git-r3.log'
"GIT_START $(Get-Date -Format o)" | Out-File $log -Encoding utf8
git add -A *>> $log
"===STAGED===" | Out-File -Append $log -Encoding utf8
git status --porcelain *>> $log
git commit -m "feat: WASM Toolbox R3 - pandoc docs (JS stack), ImageMagick wasm, qrcode/barcode, regex visualizer, full-site i18n, consolidated test suite (14/14)" *>> $log
"COMMIT_EXIT $LASTEXITCODE" | Out-File -Append $log -Encoding utf8
git push origin main *>> $log
"PUSH_EXIT $LASTEXITCODE" | Out-File -Append $log -Encoding utf8
git log --oneline -3 *>> $log
"GIT_DONE $(Get-Date -Format o)" | Out-File -Append $log -Encoding utf8
