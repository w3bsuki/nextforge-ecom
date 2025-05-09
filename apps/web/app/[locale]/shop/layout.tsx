import { getDictionary } from '@repo/internationalization';
import { createMetadata } from '@repo/seo/metadata';
import type { Metadata } from 'next';

type ShopLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export const generateMetadata = async ({
  params,
}: ShopLayoutProps): Promise<Metadata> => {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return createMetadata({
    title: "Shop - Threadly",
    description: "Browse and shop for new and preloved clothing items from our community of sellers."
  });
};

export default function ShopLayout({ children }: ShopLayoutProps) {
  return <>{children}</>;
} 