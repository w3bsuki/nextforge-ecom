import { SignIn as ClerkSignIn } from '@clerk/nextjs';

export const SignIn = () => (
  <ClerkSignIn
    appearance={{
      elements: {
        header: 'hidden',
      },
    }}
    path="/sign-in"
    redirectUrl="/account"
    routing="path"
  />
);
