# Fix emoji encoding in markdown files
$files = Get-ChildItem -Recurse -Filter "*.md"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # Replace emojis with plain text
    $content = $content -replace '🚀', '[ROCKET]'
    $content = $content -replace '✅', '[DONE]'
    $content = $content -replace '⚠️', '[WARNING]'
    $content = $content -replace '📊', '[CHART]'
    $content = $content -replace '🎯', '[TARGET]'
    $content = $content -replace '💡', '[IDEA]'
    $content = $content -replace '📁', '[FOLDER]'
    $content = $content -replace '🎉', '[PARTY]'
    $content = $content -replace '📝', '[MEMO]'
    $content = $content -replace '📦', '[PACKAGE]'
    $content = $content -replace '🔧', '[WRENCH]'
    $content = $content -replace '💻', '[LAPTOP]'
    $content = $content -replace '🔥', '[FIRE]'
    $content = $content -replace '📄', '[FILE]'
    $content = $content -replace '🌟', '[STAR]'
    $content = $content -replace '🔒', '[LOCK]'
    $content = $content -replace '🚨', '[ALERT]'
    $content = $content -replace '✨', '[SPARKLES]'
    $content = $content -replace '📢', '[SPEAKER]'
    $content = $content -replace '🎨', '[ART]'
    
    Set-Content $file.FullName -Value $content -Encoding UTF8
    Write-Host "Fixed: $($file.Name)"
}

Write-Host "`nAll markdown files have been fixed!"
