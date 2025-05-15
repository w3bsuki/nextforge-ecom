import { SignIn as ClerkSignIn } from '@clerk/nextjs';

export const SignIn = ({ redirectUrl }: { redirectUrl?: string }) => (
  <ClerkSignIn
    appearance={{
      layout: {
        socialButtonsVariant: 'iconButton',
        socialButtonsPlacement: 'bottom',
        termsPageUrl: '/legal/terms',
        privacyPageUrl: '/legal/privacy',
      },
      elements: {
        rootBox: 'mx-auto w-full max-w-[440px]',
        card: 'bg-background shadow-none border-0',
        headerTitle: 'text-2xl font-bold',
        headerSubtitle: 'text-muted-foreground',
        socialButtons: 'grid grid-cols-2 gap-4',
        socialButtonsIconButton: 'w-full border hover:bg-muted',
        formButtonPrimary:
          'bg-primary hover:bg-primary/90 text-primary-foreground',
        formFieldLabel: 'text-foreground',
        formFieldInput: 'bg-background border focus:ring-primary',
        footerActionText: 'text-muted-foreground',
        footerActionLink: 'text-primary hover:text-primary/90',
        dividerLine: 'bg-border',
        dividerText: 'text-muted-foreground bg-background px-4',
      },
    }}
    path="/[locale]/sign-in"
    redirectUrl={
      redirectUrl ||
      process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL ||
      '/[locale]/account'
    }
  />
);
