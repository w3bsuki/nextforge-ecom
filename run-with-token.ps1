# Set the BaseHub token
$env:BASEHUB_TOKEN = "bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28"
Write-Host "BaseHub token has been set: $env:BASEHUB_TOKEN"

# Run the dev server
Write-Host "Starting the development server..."
pnpm run dev 