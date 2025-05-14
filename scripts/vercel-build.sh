#!/bin/bash

# Set database token from environment
echo "Setting up environment..."
export BASEHUB_TOKEN="bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28"

# Run permission fix script if it exists
if [ -f ./scripts/fix-build-permissions.sh ]; then
    echo "Running permission fix script..."
    chmod +x ./scripts/fix-build-permissions.sh
    ./scripts/fix-build-permissions.sh
fi

# Ensure the database directory exists
echo "Checking database package..."
cd packages/database

# Generate Prisma client
echo "Generating Prisma client..."
npx prisma generate --schema=./prisma/schema.prisma

# Return to root
cd ../..

# Run the build
echo "Running main build..."
pnpm run build 