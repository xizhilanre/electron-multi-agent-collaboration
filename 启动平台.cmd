@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "TEMP=%CD%\apps\electron\release\runtime"
set "TMP=%TEMP%"
if not exist "%TEMP%" mkdir "%TEMP%"
for /f "delims=" %%F in ('dir /b /a-d /o-d "apps\electron\release\MultiAgent-Portable-Admin-*-x64.exe" 2^>nul') do (
  start "" "apps\electron\release\%%F"
  exit /b
)
echo Build the Windows EXE first.
pause
exit /b 1
