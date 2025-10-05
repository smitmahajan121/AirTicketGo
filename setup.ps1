# ============================================
# AirTicketGo - Quick Setup Script
# Run this after executing database schema
# ============================================

Write-Host ""
Write-Host "AirTicketGo - Quick Setup Wizard" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if database is executed
Write-Host "STEP 1: Database Setup" -ForegroundColor Yellow
Write-Host ""
Write-Host "Have you executed the database schema in Supabase?" -ForegroundColor White
Write-Host "  1. Open https://supabase.com/dashboard" -ForegroundColor Gray
Write-Host "  2. Go to SQL Editor" -ForegroundColor Gray
Write-Host "  3. Execute database/schema.sql" -ForegroundColor Gray
Write-Host "  4. Execute database/seed-flights.sql" -ForegroundColor Gray
Write-Host ""
$dbExecuted = Read-Host "Is database setup complete? (Y/N)"

if ($dbExecuted -ne "Y" -and $dbExecuted -ne "y") {
    Write-Host ""
    Write-Host " Please execute the database schema first!" -ForegroundColor Red
    Write-Host "   See: database/EXECUTE_NOW.md for instructions" -ForegroundColor Yellow
    Write-Host ""
    exit
}

# Step 2: Get Supabase credentials
Write-Host ""
Write-Host "STEP 2: Supabase Configuration" -ForegroundColor Yellow
Write-Host ""
Write-Host "Please provide your Supabase credentials:" -ForegroundColor White
Write-Host "(Find these in Supabase Dashboard → Settings → API)" -ForegroundColor Gray
Write-Host ""

$supabaseUrl = Read-Host "Supabase Project URL (https://xxxxx.supabase.co)"
$supabaseAnonKey = Read-Host "Supabase Anon/Public Key"
$supabaseServiceKey = Read-Host "Supabase Service Role Key"

# Step 3: Create frontend .env
Write-Host ""
Write-Host "STEP 3: Creating Frontend Configuration" -ForegroundColor Yellow

$frontendEnv = @"
# Supabase Configuration
VITE_SUPABASE_URL=$supabaseUrl
VITE_SUPABASE_ANON_KEY=$supabaseAnonKey

# Backend API URL
VITE_BACKEND_API_URL=http://localhost:8080/api

# Firebase Configuration (Already configured)
VITE_FIREBASE_API_KEY=AIzaSyDcp5W5DbHNzDs_1v_s3Avl_jhx9j-DYoE
VITE_FIREBASE_AUTH_DOMAIN=airticketgo-27643.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=airticketgo-27643
VITE_FIREBASE_STORAGE_BUCKET=airticketgo-27643.firebasestorage.app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=200414325092
VITE_FIREBASE_APP_ID=1:200414325092:web:eb483e1d1f3cb469313271
"@

$frontendEnvPath = "airline-booking-system/frontend/.env"
$frontendEnv | Out-File -FilePath $frontendEnvPath -Encoding UTF8
Write-Host "Created: $frontendEnvPath" -ForegroundColor Green

# Step 4: Update frontend supabase-config.js
Write-Host ""
Write-Host "STEP 4: Updating Frontend Supabase Config" -ForegroundColor Yellow

$supabaseConfigPath = "airline-booking-system/frontend/js/supabase-config.js"
$supabaseConfigContent = Get-Content $supabaseConfigPath -Raw

$supabaseConfigContent = $supabaseConfigContent -replace "url: 'YOUR_SUPABASE_URL'", "url: '$supabaseUrl'"
$supabaseConfigContent = $supabaseConfigContent -replace "anonKey: 'YOUR_SUPABASE_ANON_KEY'", "anonKey: '$supabaseAnonKey'"

$supabaseConfigContent | Out-File -FilePath $supabaseConfigPath -Encoding UTF8
Write-Host " Updated: $supabaseConfigPath" -ForegroundColor Green

# Step 5: Create backend .env
Write-Host ""
Write-Host "STEP 5: Creating Backend Configuration" -ForegroundColor Yellow

$backendEnv = @"
# Server Configuration
SERVER_PORT=8080
SPRING_PROFILES_ACTIVE=dev

# Supabase Configuration
SUPABASE_URL=$supabaseUrl
SUPABASE_SERVICE_ROLE_KEY=$supabaseServiceKey
SUPABASE_ANON_KEY=$supabaseAnonKey

# Firebase Configuration
FIREBASE_PROJECT_ID=airticketgo-27643

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000

# Application Settings
APP_NAME=AirTicketGo
APP_VERSION=1.0.0
"@

$backendEnvPath = "airline-booking-system/backend/.env"
$backendEnv | Out-File -FilePath $backendEnvPath -Encoding UTF8
Write-Host " Created: $backendEnvPath" -ForegroundColor Green

# Step 6: Add Supabase script to index.html
Write-Host ""
Write-Host "STEP 6: Updating index.html" -ForegroundColor Yellow

$indexPath = "airline-booking-system/frontend/index.html"
$indexContent = Get-Content $indexPath -Raw

# Check if Supabase script is already added
if ($indexContent -notmatch "supabase-js") {
    $firebaseScriptLine = '<script src="https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js"></script>'
    $supabaseScript = @"
    
    <!-- Supabase Client Library -->
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
"@
    
    $indexContent = $indexContent -replace [regex]::Escape($firebaseScriptLine), "$firebaseScriptLine$supabaseScript"
    $indexContent | Out-File -FilePath $indexPath -Encoding UTF8
    Write-Host " Added Supabase script to index.html" -ForegroundColor Green
} else {
    Write-Host " Supabase script already in index.html" -ForegroundColor Green
}

# Summary
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "SETUP COMPLETE!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Test Frontend:" -ForegroundColor White
Write-Host "   cd airline-booking-system/frontend" -ForegroundColor Gray
Write-Host "   ./start-server.ps1" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Build Backend (Optional):" -ForegroundColor White
Write-Host "   cd airline-booking-system/backend" -ForegroundColor Gray
Write-Host "   mvn clean install" -ForegroundColor Gray
Write-Host "   mvn spring-boot:run" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Open browser:" -ForegroundColor White
Write-Host "   http://localhost:5500" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Test Login:" -ForegroundColor White
Write-Host "   - Click Login button" -ForegroundColor Gray
Write-Host "   - Sign in with Google" -ForegroundColor Gray
Write-Host "   - Check browser console for Supabase sync" -ForegroundColor Gray
Write-Host ""
Write-Host " For detailed implementation guide:" -ForegroundColor Yellow
Write-Host "   See: IMPLEMENTATION_GUIDE.md" -ForegroundColor Cyan
Write-Host ""

# Open implementation guide
$openGuide = Read-Host "Open IMPLEMENTATION_GUIDE.md now? (Y/N)"
if ($openGuide -eq "Y" -or $openGuide -eq "y") {
    code IMPLEMENTATION_GUIDE.md
}

Write-Host ""
Write-Host "Happy Coding!" -ForegroundColor Cyan
Write-Host ""
