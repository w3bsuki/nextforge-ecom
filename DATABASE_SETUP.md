# Database Setup Guide

This project uses [Neon PostgreSQL](https://neon.tech/) as its primary database, with a fallback to a mock in-memory database for development if no connection string is provided.

## Required Environment Variables

Before running the project, you must set up the required database environment variables:

1. Create a `.env.local` file in the root directory of the project
2. Add your database connection string:

```
DATABASE_URL="postgresql://username:password@your-neon-database-url.neon.tech/neondb?sslmode=require"
```

## Setting Up Neon PostgreSQL

1. Create a free account at [Neon](https://neon.tech/)
2. Create a new project
3. Create a new branch (or use the default `main` branch)
4. Create a new role and password
5. Get your connection string from the Neon dashboard
6. Replace `username`, `password`, and `your-neon-database-url` in the connection string with your actual credentials

## Troubleshooting Database Connection Issues

If you encounter database connection errors when adding products:

1. **Check your .env.local file**: Ensure the DATABASE_URL is correctly formatted and has no trailing spaces
2. **Verify connection string**: Make sure your connection string includes the correct username, password, and database URL
3. **Check console logs**: Look for database connection errors in the console
4. **Restart the development server**: Stop and restart the server after adding or changing environment variables
5. **Verify database schema**: Run `pnpm db:push` to update your database schema

## Mock Database Mode

When no `DATABASE_URL` is provided, the application will fall back to a mock in-memory database. This is useful for development but has limitations:

- Data is not persisted between server restarts
- Limited mock data is provided
- Some complex queries may not work as expected

To use the mock database (for development only):
1. Do not set the `DATABASE_URL` environment variable
2. The console will show warnings about using the mock database

## Prisma Commands

```bash
# Apply schema changes to your database
pnpm db:push

# Open Prisma Studio to view and edit your database
pnpm db:studio

# Run database seed script
pnpm db:seed
```

## Useful commands

- **Start Prisma Studio**: View and edit your database through a visual interface
  ```
  cd packages/database
  npm run db:studio
  ```

- **Reset your database**: If you need to start fresh, you can delete all data and apply the schema again
  ```
  cd packages/database
  npx prisma migrate reset
  npm run db:push
  npm run db:seed
  ```

## Database Structure

The application uses the following database models:

- **Product**: Products listed for sale
- **Category**: Product categories (Women, Men, Kids, etc.)
- **User**: User accounts, including sellers

## Troubleshooting

- **Can't connect to the database**: Make sure your DATABASE_URL in the `.env` file is correct and your IP address is allowed in the Neon console
- **Prisma errors**: Try running `npm run build` in the database package to regenerate the Prisma client
- **Seeding fails**: Check that your DATABASE_URL is correct and that you have the required permissions 