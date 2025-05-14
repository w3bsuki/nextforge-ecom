import { SignIn as ClerkSignIn } from '@clerk/nextjs';

export const SignIn = ({ redirectUrl }: { redirectUrl?: string }) => (
  <ClerkSignIn
    appearance={{
      elements: {
        header: 'hidden',
      },
    }}
    path="/sign-in"
    redirectUrl={
      redirectUrl ||
      process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL ||
      '/account'
    }
    routing="path"
  />
);
