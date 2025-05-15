'use client';

import { SignUp } from '@clerk/nextjs';

interface SignUpPageProps {
  params: {
    locale: string;
  };
  searchParams?: { [key: string]: string | string[] | undefined };
}

export default function SignUpPage({ params: { locale } }: SignUpPageProps) {
  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-6">
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="font-semibold text-2xl tracking-tight">
          Create an account
        </h1>
        <p className="text-muted-foreground text-sm">
          Enter your email below to create your account
        </p>
      </div>
      <SignUp
        routing="path"
        path={`/${locale}/sign-up`}
        signInUrl={`/${locale}/sign-in`}
        afterSignUpUrl={`/${locale}/account/profile`}
        appearance={{
          elements: {
            rootBox: 'w-full',
            card: 'bg-background shadow-none border-0',
            headerTitle: 'hidden',
            headerSubtitle: 'hidden',
            socialButtonsBlockButton:
              'bg-white text-black border hover:bg-accent',
            formFieldInput: 'bg-input border-input',
            formButtonPrimary:
              'bg-primary text-primary-foreground hover:bg-primary/90',
            footerActionLink: 'text-primary hover:text-primary/90',
            dividerLine: 'bg-border',
            dividerText: 'text-muted-foreground',
          },
        }}
      />
      <p className="px-8 text-center text-muted-foreground text-sm">
        By clicking continue, you agree to our{' '}
        <a
          href={`/${locale}/terms`}
          className="underline underline-offset-4 hover:text-primary"
        >
          Terms of Service
        </a>{' '}
        and{' '}
        <a
          href={`/${locale}/privacy`}
          className="underline underline-offset-4 hover:text-primary"
        >
          Privacy Policy
        </a>
        .
      </p>
    </div>
  );
}
