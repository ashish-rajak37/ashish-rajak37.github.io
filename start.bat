@echo off
cd /d "%~dp0"

where npm >nul 2>nul
if %errorlevel% equ 0 (
    echo Using system Node.js
    npm run preview -- --host 127.0.0.1
    goto :eof
)

set "PORTABLE_NODE=%LOCALAPPDATA%\Temp\kilo\node-v22.24.0-win-x64"
if exist "%PORTABLE_NODE%\npm.cmd" (
    echo Using portable Node.js
    set "PATH=%PORTABLE_NODE%;%PATH%"
    npm run preview -- --host 127.0.0.1
    goto :eof
)

echo Node.js not found. Please install Node.js or run the portable setup again.
pause