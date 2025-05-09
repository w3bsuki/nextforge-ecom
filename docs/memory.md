# Project Memory

This document serves as a persistent memory for the project, tracking key decisions, challenges, and context that will be valuable for future development.

## Project Setup

- **Initial Template**: Project initialized using `npx next-forge@latest init` on May 2023
- **Environment Setup**: Required several environment variables including Clerk auth, Stripe, Resend, and BaseHub tokens
- **Port Configuration**: Modified default ports to avoid conflicts (Web: 4001, API: 4002)
- **Repository**: Set up Git repository at https://github.com/w3bsuki/next-forge-ecom.git

## Design Decisions

- **UI Framework**: Using shadcn UI components with Tailwind CSS for styling
- **Enhanced UI**: Applied gradient effects, animations, and improved visual hierarchy on landing page
- **Icon Library**: Using Lucide React for consistent iconography
- **Theme**: Maintaining a clean, modern aesthetic with subtle animations and transitions

## Architecture Decisions

- **Monorepo Structure**: 
  - `apps/web`: Public-facing marketing and storefront
  - `apps/app`: Authenticated user dashboard and account management
  - `apps/api`: Backend services and integrations
  - `packages/*`: Shared utilities and components

- **Authentication**: Using Clerk for user authentication and management
- **Database**: Prisma ORM with PostgreSQL for data storage
- **CMS**: BaseHub for content management
- **Payment Processing**: Stripe for payments and subscription management

## Known Challenges

- **Environment Configuration**: Numerous environment variables required for all services to function properly
- **Stripe CLI**: Integration requires proper installation of Stripe CLI
- **Port Conflicts**: Default ports may require adjustment in different environments

## Development Workflow

- **Local Development**: Using `cd pnpm dev` to run all services
- **Testing Strategy**: TBD
- **Deployment Pipeline**: TBD

## Future Considerations

- Mobile app strategy (React Native vs. PWA)
- Internationalization approach for global markets
- Performance optimizations for image-heavy product catalogs
- Analytics integration for user behavior tracking
- SEO strategy for product pages

## Onboarding New Developers

New developers should:
1. Review this memory document
2. Set up all required environment variables
3. Understand the monorepo structure
4. Familiarize themselves with the core technologies (Next.js, shadcn UI, Prisma)
5. Follow the established code patterns in each module 