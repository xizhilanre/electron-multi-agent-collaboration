@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "RUNTIME=%CD%\apps\electron\release\runtime"
set "TEMP=%RUNTIME%"
set "TMP=%RUNTIME%"
set "CRAFT_CONFIG_DIR=%RUNTIME%\config"
set "APPDATA=%RUNTIME%\roaming"
set "LOCALAPPDATA=%RUNTIME%\local"
if not exist "%TEMP%" mkdir "%TEMP%"
if not exist "%CRAFT_CONFIG_DIR%" mkdir "%CRAFT_CONFIG_DIR%"
if not exist "%APPDATA%" mkdir "%APPDATA%"
if not exist "%LOCALAPPDATA%" mkdir "%LOCALAPPDATA%"
for /f "delims=" %%F in ('dir /b /a-d /o-d "apps\electron\release\MultiAgent-Portable-0*-x64.exe" 2^>nul') do (
  start "" "apps\electron\release\%%F"
  exit /b 0
)
echo Build the Windows EXE first.
exit /b 1
