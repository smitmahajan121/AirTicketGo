# PowerShell script to start the frontend application
# This will automatically detect and use the best available method

Write-Host "🚀 Starting AirTicketGo Frontend Server..." -ForegroundColor Cyan
Write-Host ""

# Get the frontend directory
$frontendDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $frontendDir

Write-Host "📁 Frontend Directory: $frontendDir" -ForegroundColor Yellow
Write-Host ""

# Function to check if a command exists
function Test-Command {
    param($Command)
    $null -ne (Get-Command $Command -ErrorAction SilentlyContinue)
}

# Function to open browser
function Open-Browser {
    param($Url)
    Start-Sleep -Seconds 2
    Start-Process $Url
}

# Option 1: Check for Python
if (Test-Command python) {
    Write-Host "✅ Python detected! Starting HTTP server..." -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Server will start at: http://localhost:5500" -ForegroundColor Cyan
    Write-Host "📝 Press Ctrl+C to stop the server" -ForegroundColor Yellow
    Write-Host ""
    
    # Open browser after 2 seconds
    Start-Job -ScriptBlock {
        Start-Sleep -Seconds 2
        Start-Process "http://localhost:5500"
    } | Out-Null
    
    # Start Python server
    python -m http.server 5500
}
# Option 2: Check for Node.js and http-server
elseif (Test-Command node) {
    Write-Host "✅ Node.js detected! Checking for http-server..." -ForegroundColor Green
    
    # Check if http-server is installed
    if (Test-Command http-server) {
        Write-Host "✅ http-server found! Starting..." -ForegroundColor Green
        Write-Host ""
        Write-Host "🌐 Server will start at: http://localhost:5500" -ForegroundColor Cyan
        Write-Host "📝 Press Ctrl+C to stop the server" -ForegroundColor Yellow
        Write-Host ""
        
        # Open browser after 2 seconds
        Start-Job -ScriptBlock {
            Start-Sleep -Seconds 2
            Start-Process "http://localhost:5500"
        } | Out-Null
        
        # Start http-server
        http-server -p 5500
    }
    else {
        Write-Host "⚠️  http-server not installed" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Installing http-server globally..." -ForegroundColor Cyan
        npm install -g http-server
        
        Write-Host ""
        Write-Host "✅ Installation complete! Starting server..." -ForegroundColor Green
        Write-Host ""
        Write-Host "🌐 Server will start at: http://localhost:5500" -ForegroundColor Cyan
        Write-Host "📝 Press Ctrl+C to stop the server" -ForegroundColor Yellow
        Write-Host ""
        
        # Open browser after 2 seconds
        Start-Job -ScriptBlock {
            Start-Sleep -Seconds 2
            Start-Process "http://localhost:5500"
        } | Out-Null
        
        # Start http-server
        http-server -p 5500
    }
}
# Option 3: Check for PHP
elseif (Test-Command php) {
    Write-Host "✅ PHP detected! Starting built-in server..." -ForegroundColor Green
    Write-Host ""
    Write-Host "🌐 Server will start at: http://localhost:5500" -ForegroundColor Cyan
    Write-Host "📝 Press Ctrl+C to stop the server" -ForegroundColor Yellow
    Write-Host ""
    
    # Open browser after 2 seconds
    Start-Job -ScriptBlock {
        Start-Sleep -Seconds 2
        Start-Process "http://localhost:5500"
    } | Out-Null
    
    # Start PHP server
    php -S localhost:5500
}
# No suitable server found
else {
    Write-Host "❌ No suitable web server found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install one of the following:" -ForegroundColor Yellow
    Write-Host "  • Python:   https://www.python.org/downloads/" -ForegroundColor White
    Write-Host "  • Node.js:  https://nodejs.org/" -ForegroundColor White
    Write-Host "  • PHP:      https://www.php.net/downloads" -ForegroundColor White
    Write-Host ""
    Write-Host "Or use VS Code Live Server extension:" -ForegroundColor Yellow
    Write-Host "  1. Install 'Live Server' extension in VS Code" -ForegroundColor White
    Write-Host "  2. Right-click index.html → 'Open with Live Server'" -ForegroundColor White
    Write-Host ""
    
    # Try to open with VS Code at least
    if (Test-Path "index.html") {
        Write-Host "Opening index.html in VS Code..." -ForegroundColor Cyan
        code index.html
    }
    
    Write-Host ""
    Write-Host "Press any key to exit..." -ForegroundColor Gray
    $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
}
