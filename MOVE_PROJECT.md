# Project Move Guide

You currently have a nested project structure with an outer `next-forge` folder and an inner `next-forge` folder containing all the actual code. This setup is causing issues with package installations and environment variables.

## Step 1: Create the .env.local file

First, create a `.env.local` file in the inner project folder with your database connection:

```bash
# Navigate to the inner folder
cd next-forge

# Create the .env.local file
echo 'DATABASE_URL="postgresql://user:password@your-neon-database-url.neon.tech/neondb?sslmode=require"' > .env.local
```

**Important**: Replace the placeholder connection string with your actual Neon PostgreSQL connection string.

## Step 2: Backup your project

Before moving files, create a backup:

```bash
# Navigate back to the outer folder
cd ..

# Create a backup of the entire project
cp -r next-forge next-forge-backup
```

## Step 3: Move all files to the outer folder

```bash
# Move all files and folders from inner to outer directory
# For Windows PowerShell:
Get-ChildItem -Path .\next-forge\* -Recurse | Move-Item -Destination .\ -Force

# For Linux/Mac:
# mv next-forge/* .
```

## Step 4: Fix the package.json

The outer folder has a corrupted package.json. Replace it with the inner one:

```bash
# Remove the corrupted package.json
rm package.json

# Rename the moved package.json (if it got a different name during the move)
mv next-forge-package.json package.json
```

## Step 5: Clean up empty inner folder

```bash
# Remove the now-empty inner folder
rm -rf next-forge
```

## Step 6: Reinstall dependencies

```bash
# Reinstall all dependencies to make sure everything is in the right place
pnpm install
```

## Step 7: Test the application

```bash
# Start the development server 
pnpm dev
```

Now your project should be properly structured with all files in a single folder, and the database connection should work correctly. 