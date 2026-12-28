@rem Opens the window of a release, tools/release.ps1, with no console left behind it
@setlocal
@set "SLAED_WINDOW=%~dp0release.ps1"
@powershell -NoProfile -Command "Start-Process powershell -WindowStyle Hidden -ArgumentList ('-NoProfile -ExecutionPolicy Bypass -File \"' + $env:SLAED_WINDOW + '\"')"
