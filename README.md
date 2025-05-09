# Next Forge Clothing Marketplace

A modern, fashion-focused marketplace platform built on the Next Forge monorepo template. This project provides a solid foundation for a clothing marketplace where users can both buy and sell fashion items with a powerful, user-friendly experience.

## Features

- 👔 **Clothing Marketplace Platform**: User-generated product listings, fashion categories, and style collections
- 👤 **Seller Profiles**: User accounts with selling capabilities, reputation systems, and inventory management
- 📸 **Advanced Image Handling**: Multi-image uploads, galleries, and visual-first design for fashion
- 💳 **Payment Processing**: Integrated with Stripe Connect for secure marketplace transactions
- 💬 **Community Features**: Follow sellers, style collections, outfit sharing, and messaging
- 📱 **Mobile Optimized**: Designed for both mobile shopping and on-the-go selling
- 🔍 **Fashion-Specific Search**: Filter by size, color, material, brand, condition, and style
- 🚀 **Performance Optimized**: Fast image loading and responsive design for fashion browsing
- 🌐 **Internationalization**: Multi-language support for global fashion community
- 🔒 **Secure**: Buyer and seller protection built-in

## Tech Stack

- **Frontend**: Next.js, React, Tailwind CSS, shadcn UI
- **Backend**: Next.js API routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: Clerk for user and seller accounts
- **Payments**: Stripe Connect for marketplace transactions
- **Image Handling**: Advanced media management for fashion photography
- **CMS**: BaseHub integration for content management
- **Email**: Resend for transactional emails
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database
- Stripe Connect account
- Clerk account for authentication
- Mintlify CLI (optional, for documentation)

### Environment Setup

1. Clone the repository
```bash
git clone https://github.com/w3bsuki/next-forge-ecom.git
cd next-forge-ecom
```

2. Install dependencies
```bash
pnpm install
```

3. Set up environment variables
Copy the example environment files and update with your credentials:
```bash
cp .env.example .env
```

4. Set up the database
```bash
pnpm migrate
```

5. Start the development server
```bash
pnpm dev
```

The application will be available at:
- Web: http://localhost:4001
- API: http://localhost:4002
- Email preview: http://localhost:3003
- Docs: http://localhost:3004
- Prisma Studio: http://localhost:3005
- Storybook: http://localhost:6006

## Project Structure

```
next-forge-ecom/
├── apps/
│   ├── app/          # User/Seller dashboard & account management
│   ├── api/          # Backend API for marketplace functionality
│   ├── docs/         # Documentation site
│   ├── email/        # Email templates for marketplace communications
│   ├── storybook/    # Component library
│   ├── studio/       # Prisma Studio
│   └── web/          # Public-facing marketplace
├── packages/
│   ├── ai/           # AI for style recommendations
│   ├── analytics/    # Analytics tools for marketplace insights
│   ├── auth/         # Authentication utilities
│   ├── cms/          # CMS integration for fashion content
│   ├── database/     # Database client and schema for clothing items
│   ├── design-system/# Fashion-focused UI components and theming
│   └── ...           # Additional shared packages
└── docs/             # Project documentation
```

## Documentation

- [Project Context](./docs/context.md)
- [Project Memory](./docs/memory.md)
- [Project Plan](./docs/project-plan.md)

## Contributing

Please read our [Contributing Guide](./CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built on [Next Forge](https://github.com/next-forge/next-forge)
- UI components by [shadcn UI](https://ui.shadcn.com/)
