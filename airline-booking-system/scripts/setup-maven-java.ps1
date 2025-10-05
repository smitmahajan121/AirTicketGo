param(
    [string]$JavaHome,
    [string]$MavenZipPath,
    [string]$MavenHome,
    [switch]$SystemWide
)

function Write-Info($msg) { Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg)  { Write-Host "[ERROR] $msg" -ForegroundColor Red }

$targetScope = if ($SystemWide) { 'Machine' } else { 'User' }
Write-Info "Using scope: $targetScope"

# Resolve Java
if (-not $JavaHome) {
    if ($env:JAVA_HOME -and (Test-Path $env:JAVA_HOME)) {
        $JavaHome = $env:JAVA_HOME
        Write-Info "Detected existing JAVA_HOME at $JavaHome"
    } else {
        Write-Warn "JAVA_HOME not provided. If Java is on PATH, Maven may still work."
    }
}

# Resolve Maven Home
if (-not $MavenHome) {
    if ($env:MAVEN_HOME -and (Test-Path $env:MAVEN_HOME)) {
        $MavenHome = $env:MAVEN_HOME
        Write-Info "Detected existing MAVEN_HOME at $MavenHome"
    }
}

# Optionally extract Maven ZIP
if ($MavenZipPath) {
    if (-not (Test-Path $MavenZipPath)) {
        Write-Err "Maven ZIP not found at $MavenZipPath"
        exit 1
    }
    try {
        $zipName = [System.IO.Path]::GetFileNameWithoutExtension($MavenZipPath)
        if (-not $MavenHome) {
            $defaultBase = "C:\\Tools"
            if (-not (Test-Path $defaultBase)) { New-Item -ItemType Directory -Force -Path $defaultBase | Out-Null }
            $MavenHome = Join-Path $defaultBase $zipName
        }
        if (-not (Test-Path $MavenHome)) {
            Write-Info "Extracting Maven to $MavenHome ..."
            Expand-Archive -Path $MavenZipPath -DestinationPath (Split-Path -Parent $MavenHome) -Force
            # If zip extracts to a nested folder, adjust
            $extractedDir = Join-Path (Split-Path -Parent $MavenHome) $zipName
            if ((Test-Path $extractedDir) -and ($extractedDir -ne $MavenHome)) {
                Rename-Item -Path $extractedDir -NewName ([System.IO.Path]::GetFileName($MavenHome)) -Force
            }
        } else {
            Write-Info "Maven destination already exists at $MavenHome; skipping extract"
        }
    } catch {
        Write-Err "Failed to extract Maven ZIP: $_"
        exit 1
    }
}

# Set Environment Variables
if ($JavaHome) {
    [Environment]::SetEnvironmentVariable('JAVA_HOME', $JavaHome, $targetScope)
    Write-Info "Set JAVA_HOME => $JavaHome ($targetScope)"
}
if ($MavenHome) {
    [Environment]::SetEnvironmentVariable('MAVEN_HOME', $MavenHome, $targetScope)
    [Environment]::SetEnvironmentVariable('M2_HOME', $MavenHome, $targetScope)
    Write-Info "Set MAVEN_HOME/M2_HOME => $MavenHome ($targetScope)"
}

# Update PATH
function Add-ToPath([string]$PathToAdd, [string]$Scope) {
    if (-not $PathToAdd) { return }
    $current = [Environment]::GetEnvironmentVariable('Path', $Scope)
    $paths = $current -split ';' | Where-Object { $_ -and $_.Trim() -ne '' }
    if ($paths -notcontains $PathToAdd) {
        $newPath = if ($current -and $current.Trim().Length -gt 0) { $current.TrimEnd(';') + ";$PathToAdd" } else { $PathToAdd }
        [Environment]::SetEnvironmentVariable('Path', $newPath, $Scope)
        Write-Info "Appended to PATH ($Scope): $PathToAdd"
    } else {
        Write-Info "PATH already contains: $PathToAdd ($Scope)"
    }
}

if ($JavaHome) { Add-ToPath (Join-Path $JavaHome 'bin') $targetScope }
if ($MavenHome) { Add-ToPath (Join-Path $MavenHome 'bin') $targetScope }

# Session PATH update for immediate use
if ($JavaHome) { $env:JAVA_HOME = $JavaHome; $env:Path = ("$($JavaHome)\bin;" + $env:Path) }
if ($MavenHome) { $env:MAVEN_HOME = $MavenHome; $env:M2_HOME = $MavenHome; $env:Path = ("$($MavenHome)\bin;" + $env:Path) }

# Verify
Write-Info 'Verifying Java and Maven...'
try {
    & java -version 2>&1 | Write-Host
} catch { Write-Warn 'Java not found on PATH in this session.' }
try {
    & mvn -v 2>&1 | Write-Host
} catch { Write-Warn 'Maven not found on PATH in this session.' }

Write-Host ''
Write-Info 'Done. Open a NEW PowerShell window to ensure PATH changes take effect globally.'
Write-Info 'Example: cd D:\\AirTicketGo\\airline-booking-system\\backend; mvn spring-boot:run'

