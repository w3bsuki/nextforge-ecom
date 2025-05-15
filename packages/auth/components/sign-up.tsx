import { SignUp as ClerkSignUp } from '@clerk/nextjs';

export const SignUp = ({ redirectUrl }: { redirectUrl?: string }) => (
  <ClerkSignUp
    appearance={{
      elements: {
        header: 'hidden',
      },
    }}
    redirectUrl={
      redirectUrl ||
      process.env.NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL ||
      '/account'
    }
    path="/sign-up"
  />
);
