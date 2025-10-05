@echo off
REM Batch file to start the frontend server
REM Double-click this file to start the application

echo.
echo ========================================
echo    AirTicketGo Frontend Server
echo ========================================
echo.

cd /d "%~dp0"

REM Check for Python
where python >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] Python detected! Starting server...
    echo.
    echo Server will start at: http://localhost:5500
    echo Press Ctrl+C to stop the server
    echo.
    echo Opening browser in 3 seconds...
    echo.
    
    REM Open browser after 3 seconds in background
    start /B cmd /c "timeout /t 3 >nul & start http://localhost:5500"
    
    REM Start Python server
    python -m http.server 5500
    goto :end
)

REM Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    where http-server >nul 2>nul
    if %ERRORLEVEL% EQU 0 (
        echo [OK] Node.js and http-server detected! Starting server...
        echo.
        echo Server will start at: http://localhost:5500
        echo Press Ctrl+C to stop the server
        echo.
        echo Opening browser in 3 seconds...
        echo.
        
        REM Open browser after 3 seconds in background
        start /B cmd /c "timeout /t 3 >nul & start http://localhost:5500"
        
        REM Start http-server
        http-server -p 5500
        goto :end
    ) else (
        echo [WARN] http-server not installed. Installing...
        echo.
        npm install -g http-server
        echo.
        echo [OK] Installation complete! Starting server...
        echo.
        echo Server will start at: http://localhost:5500
        echo Press Ctrl+C to stop the server
        echo.
        echo Opening browser in 3 seconds...
        echo.
        
        REM Open browser after 3 seconds in background
        start /B cmd /c "timeout /t 3 >nul & start http://localhost:5500"
        
        REM Start http-server
        http-server -p 5500
        goto :end
    )
)

REM Check for PHP
where php >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo [OK] PHP detected! Starting server...
    echo.
    echo Server will start at: http://localhost:5500
    echo Press Ctrl+C to stop the server
    echo.
    echo Opening browser in 3 seconds...
    echo.
    
    REM Open browser after 3 seconds in background
    start /B cmd /c "timeout /t 3 >nul & start http://localhost:5500"
    
    REM Start PHP server
    php -S localhost:5500
    goto :end
)

REM No suitable server found
echo [ERROR] No suitable web server found!
echo.
echo Please install one of the following:
echo   - Python:  https://www.python.org/downloads/
echo   - Node.js: https://nodejs.org/
echo   - PHP:     https://www.php.net/downloads
echo.
echo Or use VS Code Live Server extension:
echo   1. Install 'Live Server' extension in VS Code
echo   2. Right-click index.html and select 'Open with Live Server'
echo.
echo Opening HOW_TO_RUN.md for instructions...
start HOW_TO_RUN.md
echo.
pause

:end
