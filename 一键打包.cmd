@echo off
setlocal
cd /d "%~dp0" || goto fail
set "tools=%CD%\node_modules\.project-tools"
set "PATH=%tools%;%PATH%"
set "TEMP=%CD%\node_modules\.tmp"
set "TMP=%TEMP%"
if not exist "%TEMP%" mkdir "%TEMP%"
set "npm_config_cache=%tools%\npm-cache"
set "BUN_INSTALL_CACHE_DIR=%tools%\bun-cache"
set "ELECTRON_CACHE=%tools%\electron-cache"
set "ELECTRON_BUILDER_CACHE=%tools%"
where bun.exe >nul 2>&1
if errorlevel 1 (
  call npm.cmd exec --yes --package=bun@1.4.5 -c "bun scripts/build-windows.ts"
) else (
  bun.exe scripts/build-windows.ts
)
if errorlevel 1 goto fail
echo Done. Send only the MultiAgent-Portable-Admin EXE in apps\electron\release.
if not defined BUILD_NONINTERACTIVE start "" explorer.exe "%CD%\apps\electron\release"
exit /b 0
:fail
echo Build failed. Check the errors above.
if not defined BUILD_NONINTERACTIVE pause
exit /b 1
