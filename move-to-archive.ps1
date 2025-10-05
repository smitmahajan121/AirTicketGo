# Move documentation files to archive folder
Write-Host "Moving debug/migration documentation to archive..." -ForegroundColor Cyan

$archiveFolder = "docs\archive"
$filesToMove = @(
    "COMPLETED_SUMMARY.md",
    "FIREBASE_AUTH_FIX.md",
    "FIXES_VERIFICATION.md",
    "IMPLEMENTATION_DETAILS.md",
    "IMPLEMENTATION_GUIDE.md",
    "MIGRATION_SESSION_SUMMARY.md",
    "MIGRATION_SUMMARY.md",
    "MISSING_DATA_ANALYSIS.md",
    "PROJECT_ANALYSIS.md",
    "QUICK_SETUP_CHECKLIST.md",
    "QUICK_START_TESTING.md",
    "START_HERE.md",
    "TESTING_GUIDE.md"
)

foreach ($file in $filesToMove) {
    if (Test-Path $file) {
        Move-Item -Path $file -Destination $archiveFolder -Force
        Write-Host "✓ Moved $file" -ForegroundColor Green
    } else {
        Write-Host "✗ $file not found" -ForegroundColor Yellow
    }
}

Write-Host "`nArchive complete!" -ForegroundColor Green
Write-Host "Files moved to: $archiveFolder" -ForegroundColor Cyan
