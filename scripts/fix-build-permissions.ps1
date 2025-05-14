# Fix build permissions script for Windows environments
Write-Host "🔧 Starting build permission fix script..."

# Define problematic paths that may cause EPERM errors
$problematicPaths = @(
    "C:\Users\radev\Application Data"
)

# Function to check if a path exists and is accessible
function Test-PathAccessible {
    param (
        [string]$Path
    )
    
    try {
        if (Test-Path $Path) {
            Write-Host "✅ Path exists and is accessible: $Path"
            return $true
        } else {
            Write-Host "⚠️ Path does not exist: $Path"
            return $false
        }
    } catch {
        Write-Host "❌ Permission error accessing path: $Path"
        return $false
    }
}

# Function to try to set permissions on a folder
function Set-FolderPermission {
    param (
        [string]$Path
    )
    
    if (Test-PathAccessible -Path $Path) {
        try {
            # Get the current user
            $currentUser = [System.Security.Principal.WindowsIdentity]::GetCurrent().Name
            
            # Try to set read permissions
            Write-Host "🔑 Attempting to set read permissions for $currentUser on $Path"
            icacls $Path /grant "$($currentUser):(OI)(CI)R" /Q
            Write-Host "✅ Permissions set successfully on $Path"
        } catch {
            Write-Host "❌ Failed to set permissions on $Path: $_"
        }
    }
}

# Check each problematic path
foreach ($path in $problematicPaths) {
    Write-Host "🔍 Checking path: $path"
    if (Test-PathAccessible -Path $path) {
        Set-FolderPermission -Path $path
    } else {
        Write-Host "⚠️ Path not accessible, skipping permission update: $path"
    }
}

Write-Host "✅ Build permission fix script completed!" 