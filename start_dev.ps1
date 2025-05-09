# Next Forge Development Script for PowerShell
# This script properly handles environment variables and starts the dev environment

Write-Host "Starting Next Forge Development Environment..." -ForegroundColor Green
Write-Host "--------------------------------------------" -ForegroundColor Green

# Check if .env.local files exist in all required locations
$rootEnvFile = Test-Path .env.local
$appEnvFile = Test-Path apps/app/.env.local
$apiEnvFile = Test-Path apps/api/.env.local
$webEnvFile = Test-Path apps/web/.env.local
$dbEnvFile = Test-Path packages/database/.env

if (-not ($rootEnvFile -and $appEnvFile -and $apiEnvFile -and $webEnvFile -and $dbEnvFile)) {
    Write-Host "WARNING: Some required .env files are missing!" -ForegroundColor Yellow
    Write-Host "Make sure you have .env.local files in root, apps/app, apps/api, apps/web" -ForegroundColor Yellow
    Write-Host "and a .env file in packages/database" -ForegroundColor Yellow
}

# Note: PowerShell doesn't support the && operator like bash
# Run the development server using Turborepo
Write-Host "Starting the development server with Turbo..." -ForegroundColor Cyan
pnpm run dev 