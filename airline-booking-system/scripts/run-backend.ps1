param(
    [int]$Port = 8080,
    [switch]$BuildJar
)

function Write-Info($msg) { Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-Warn($msg) { Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg)  { Write-Host "[ERROR] $msg" -ForegroundColor Red }

$backendDir = Join-Path $PSScriptRoot '..' | Join-Path 'backend'
if (-not (Test-Path $backendDir)) {
    Write-Err "Backend directory not found at $backendDir"
    exit 1
}

Set-Location $backendDir

# Prefer Maven Wrapper if present
$mvnw = Join-Path $backendDir 'mvnw.cmd'
$useWrapper = Test-Path $mvnw

if ($BuildJar) {
    Write-Info 'Building JAR...'
    if ($useWrapper) { & $mvnw -q -DskipTests clean package } else { & mvn -q -DskipTests clean package }
    if ($LASTEXITCODE -ne 0) { Write-Err 'Build failed'; exit 1 }
    $jar = Get-ChildItem -Recurse -Filter *.jar -Path (Join-Path $backendDir 'target') | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if (-not $jar) { Write-Err 'JAR not found in target'; exit 1 }
    Write-Info "Launching jar: $($jar.FullName) on port $Port"
    $env:SERVER_PORT = "$Port"
    & java -jar $jar.FullName
} else {
    Write-Info "Starting Spring Boot on port $Port..."
    $args = @('spring-boot:run', "-Dspring-boot.run.arguments=--server.port=$Port")
    if ($useWrapper) { & $mvnw @args } else { & mvn @args }
}

