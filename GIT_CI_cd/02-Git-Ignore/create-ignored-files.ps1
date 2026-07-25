New-Item -ItemType File -Path application.log -Force | Out-Null
New-Item -ItemType File -Path debug.log -Force | Out-Null
New-Item -ItemType Directory -Path log -Force | Out-Null
Set-Content -Path log\runtime.log -Value "temporary runtime log"
Write-Host "Created ignored files. Run: git status --ignored"