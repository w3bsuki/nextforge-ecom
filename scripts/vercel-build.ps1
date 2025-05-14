# Set database token from environment
Write-Host "Setting up environment..."
$env:BASEHUB_TOKEN = "bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28"

# Run permission fix script if it exists
if (Test-Path -Path ./scripts/fix-build-permissions.ps1) {
    Write-Host "Running permission fix script..."
    & ./scripts/fix-build-permissions.ps1
}

# Ensure the database directory exists
Write-Host "Checking database package..."
Set-Location packages/database

# Generate Prisma client
Write-Host "Generating Prisma client..."
npx prisma generate --schema=./prisma/schema.prisma

# Return to root
Set-Location ../..

# Run the build
Write-Host "Running main build..."
pnpm run build 