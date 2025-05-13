# Vercel Deployment Guide

## Required Environment Variables

When deploying this project to Vercel, make sure to set up the following environment variables in the Vercel dashboard:

1. **DATABASE_URL** (Required)

   ```
   DATABASE_URL="postgresql://username:password@your-neon-database-url.neon.tech/neondb?sslmode=require"
   ```

   This is your Neon PostgreSQL connection string. See DATABASE_SETUP.md for details on setting up your database.

2. **BASEHUB_TOKEN** (Optional, already set in vercel.json)

   ```
   BASEHUB_TOKEN="bshb_pk_e7mef5bhffhack6ljzm20noald8nizq5g6209f84u3q3l3x3lh5qrkqv4cezte28"
   ```

## Setting Up Environment Variables in Vercel

1. Go to your Vercel project dashboard
2. Navigate to Settings > Environment Variables
3. Add each of the required environment variables
4. Make sure to save your changes
5. Redeploy your project for the changes to take effect

## Troubleshooting Build Errors

### Module not found: Can't resolve './generated/client'

This error occurs when the Prisma client hasn't been generated before the build process. The project includes a custom build script (`vercel-build`) that should handle this automatically. If you're still seeing this error:

1. Make sure your DATABASE_URL is correctly set in the Vercel dashboard
2. Verify that the build command in vercel.json is set to `pnpm run vercel-build`
3. Check that Prisma can connect to your database (valid connection string, IP restrictions, etc.)

### Other Build Issues

For other build issues, check:

1. The Vercel build logs for specific errors
2. That all required environment variables are set
3. Database access: ensure your database allows connections from Vercel's IP ranges
4. That your database schema matches what the application expects

## Important Notes

- The `vercel-build` script handles generating the Prisma client before building the application
- Make sure to check the Neon database console for successful connections during deployment
- If you've modified database schemas, you might need to manually run migrations before deploying
