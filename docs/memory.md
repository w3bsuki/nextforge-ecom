# Project Memory

## Purpose

This document serves as a historical record of important decisions, lessons learned, and key moments in the project's development. It helps maintain context across the team and over time.

## Key Decisions Log

### Authentication Implementation (Date: Initial Setup)

**Decision:** Use Clerk for authentication
**Context:** Needed a robust auth solution with minimal setup
**Outcome:** Successfully implemented, with some initial challenges around server-only components
**Lessons:**

- Careful separation of client/server components needed
- Middleware configuration is crucial
- Environment variables must be properly set up

### Feature Flags System (Date: Initial Setup)

**Decision:** Implement simplified same-app feature flags
**Context:** Initially attempted cross-service requests, faced URL parsing issues
**Outcome:** Successfully implemented with simplified approach
**Lessons:**

- Keep feature flags implementation simple
- Avoid cross-service requests when possible
- Consider deployment environment early

### Monorepo Structure (Date: Initial Setup)

**Decision:** Use pnpm workspace with Turborepo
**Context:** Needed efficient package management and build system
**Outcome:** Successfully set up with proper workspace configuration
**Lessons:**

- Proper workspace configuration is crucial
- Package versioning needs careful management
- Build caching improves development experience

## Technical Learnings

### Next.js App Router

1. Server/Client Component Separation
   - Clear boundaries needed
   - Careful import management required
   - Use of 'use client' directive

2. Environment Variables
   - Different behavior in various environments
   - Proper configuration for Vercel deployment
   - Security considerations

3. Build Optimization
   - Proper component splitting
   - Image optimization
   - Font loading strategies

## Problem Solutions

### Server-Only Component Issue

**Problem:** Authentication components causing server/client conflicts
**Solution:**

- Separated client and server code
- Created proper entry points
- Updated middleware configuration
**Prevention:**
- Clear documentation of component types
- Consistent pattern for auth components
- Regular testing in different environments

### Feature Flags URL Parsing

**Problem:** URL parsing errors in feature flags system
**Solution:**

- Simplified implementation
- Removed cross-service dependencies
- Improved error handling
**Prevention:**
- Early testing in all environments
- Simplified architecture where possible
- Better error handling patterns

## Best Practices Established

### Code Organization

1. Clear separation of concerns
2. Consistent file naming
3. Proper type definitions
4. Component modularity

### Development Workflow

1. Regular documentation updates
2. Consistent commit messages
3. Feature branch workflow
4. Code review process

### Testing Strategy

1. Unit tests for utilities
2. Integration tests for features
3. E2E tests for critical paths
4. Regular performance testing

## Future Considerations

### Scalability

1. Monitor build times
2. Watch bundle sizes
3. Plan for code splitting
4. Consider serverless limitations

### Maintenance

1. Regular dependency updates
2. Documentation reviews
3. Performance monitoring
4. Security audits

## Team Knowledge

### Development Environment

1. Required tools and versions
2. Environment setup steps
3. Common issues and solutions
4. Debugging approaches

### Deployment Process

1. Vercel configuration
2. Environment variables
3. Build process
4. Monitoring setup

## Update Protocol

- Add new entries for significant decisions
- Document problems and solutions
- Update best practices as they evolve
- Regular reviews of this document

## References

1. Project documentation
2. External resources
3. Team discussions
4. Technical specifications

## Project Setup

- **Initial Template**: Project initialized using `npx next-forge@latest init` on May 2023
- **Environment Setup**: Required several environment variables including Clerk auth, Stripe, Resend, and BaseHub tokens
- **Port Configuration**: Modified default ports to avoid conflicts (Web: 4001, API: 4002)
- **Repository**: Set up Git repository at <https://github.com/w3bsuki/next-forge-ecom.git>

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
