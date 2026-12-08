$ErrorActionPreference = 'Continue'
$checks = @(
    'typecheck',
    'lint',
    'test',
    'build:dashboard',
    'build:admin'
)

$failed = @()

foreach ($check in $checks) {
    Write-Host "`n==================================" -ForegroundColor Cyan
    Write-Host "Running: $check" -ForegroundColor Yellow
    Write-Host "==================================" -ForegroundColor Cyan

    npm run $check
    if ($LASTEXITCODE -ne 0) {
        $failed += $check
        Write-Host "FAILED: $check" -ForegroundColor Red
    }
    else {
        Write-Host "PASSED: $check" -ForegroundColor Green
    }
}

Write-Host "`n==================================" -ForegroundColor Cyan
if ($failed.Count -eq 0) {
    Write-Host 'ALL CHECKS PASSED' -ForegroundColor Green
}
else {
    Write-Host "Failed checks: $($failed -join ', ')" -ForegroundColor Red
}
Write-Host 'Press Enter to close this check run.' -ForegroundColor Yellow
Read-Host
