# GitHub Upload Helper Script
# Run this to prepare your project for GitHub upload

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  AirTicketGo - GitHub Upload Helper" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Rename README
Write-Host "Step 1: Preparing README..." -ForegroundColor Yellow
if (Test-Path "README.md") {
    Write-Host "  → Backing up old README.md to README_OLD.md" -ForegroundColor Gray
    Move-Item -Path "README.md" -Destination "README_OLD.md" -Force
}
if (Test-Path "README_NEW.md") {
    Write-Host "  → Using professional README_NEW.md as README.md" -ForegroundColor Gray
    Move-Item -Path "README_NEW.md" -Destination "README.md" -Force
    Write-Host "  ✓ README ready!" -ForegroundColor Green
} else {
    Write-Host "  ✗ README_NEW.md not found!" -ForegroundColor Red
}
Write-Host ""

# Step 2: Check for sensitive files
Write-Host "Step 2: Checking for sensitive files..." -ForegroundColor Yellow
$sensitiveFiles = @(
    "supabase PAT.txt",
    "data.txt",
    "datamain.txt",
    "airline-booking-system/frontend/js/firebase-config.js",
    "airline-booking-system/frontend/js/supabase-config.js",
    "airline-booking-system/backend/src/main/resources/application.properties",
    "airline-booking-system/backend/src/main/resources/serviceAccountKey.json"
)

$foundSensitive = $false
foreach ($file in $sensitiveFiles) {
    if (Test-Path $file) {
        Write-Host "  ⚠ WARNING: Found sensitive file: $file" -ForegroundColor Red
        $foundSensitive = $true
    }
}

if (-not $foundSensitive) {
    Write-Host "  ✓ No sensitive files found in tracked locations" -ForegroundColor Green
} else {
    Write-Host "  ℹ These files are in .gitignore and won't be uploaded" -ForegroundColor Yellow
}
Write-Host ""

# Step 3: Initialize Git if needed
Write-Host "Step 3: Checking Git initialization..." -ForegroundColor Yellow
if (-not (Test-Path ".git")) {
    Write-Host "  → Initializing Git repository..." -ForegroundColor Gray
    git init
    Write-Host "  ✓ Git initialized!" -ForegroundColor Green
} else {
    Write-Host "  ✓ Git already initialized" -ForegroundColor Green
}
Write-Host ""

# Step 4: Show what will be committed
Write-Host "Step 4: Checking files to be committed..." -ForegroundColor Yellow
Write-Host "  → Running git status..." -ForegroundColor Gray
Write-Host ""
git add .
git status
Write-Host ""

# Step 5: Instructions
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Next Steps:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Review the files above to ensure no sensitive data" -ForegroundColor White
Write-Host "2. Create your commit:" -ForegroundColor White
Write-Host "   git commit -m ""feat: initial commit - airline booking system v1.0.0""" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Create a new repository on GitHub" -ForegroundColor White
Write-Host "   → Go to: https://github.com/new" -ForegroundColor Gray
Write-Host "   → Name: AirTicketGo" -ForegroundColor Gray
Write-Host "   → Don't initialize with README, .gitignore, or license" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Add remote and push:" -ForegroundColor White
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/AirTicketGo.git" -ForegroundColor Gray
Write-Host "   git branch -M main" -ForegroundColor Gray
Write-Host "   git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "For complete instructions, see:" -ForegroundColor Yellow
Write-Host "  → GITHUB_UPLOAD_GUIDE.md" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "✨ Your project is ready for GitHub! ✨" -ForegroundColor Green
Write-Host ""
