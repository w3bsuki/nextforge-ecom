import { SignUp } from '@clerk/nextjs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Create a new account',
};

interface PageProps {
  params: Promise<{
    locale: string;
    'sign-up'?: string[];
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SignUpPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  await searchParams; // Wait for searchParams to resolve

  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="font-semibold text-2xl tracking-tight">
          Create an account
        </h1>
        <p className="text-muted-foreground text-sm">
          Enter your email below to create your account
        </p>
      </div>
      <SignUp
        afterSignUpUrl={`/${locale}`}
        redirectUrl={`/${locale}`}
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
