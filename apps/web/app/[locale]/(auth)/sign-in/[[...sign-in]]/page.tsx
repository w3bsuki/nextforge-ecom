import { SignIn } from '@clerk/nextjs';

interface PageProps {
  params: Promise<{
    locale: string;
    'sign-in'?: string[];
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SignInPage({ params, searchParams }: PageProps) {
  const { locale } = await params;
  await searchParams; // Wait for searchParams to resolve

  return (
    <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="font-semibold text-2xl tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground text-sm">
          Enter your email to sign in to your account
        </p>
      </div>
      <SignIn
        afterSignInUrl={`/${locale}`}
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
    </div>
  );
}
