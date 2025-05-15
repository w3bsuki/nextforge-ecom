import { Button } from '@repo/design-system/components/ui/button';
import { getDictionary } from '@repo/internationalization';
import type { Dictionary } from '@repo/internationalization';
import { createMetadata } from '@repo/seo/metadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { BetaBanner } from './components/beta-banner';
import { CategoriesCarousel } from './components/categories-carousel';
import { CommunityShowcase } from './components/community-showcase';
import { FeaturedCollections } from './components/featured-collections';
import { Hero } from './components/hero';
import { Testimonials } from './components/testimonials';
import { TrendingProducts } from './components/trending-products';

type HomeProps = {
  params: Promise<{
    locale: string;
  }>;
};

export const generateMetadata = async ({
  params,
}: HomeProps): Promise<Metadata> => {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return createMetadata({
    title: 'Threadly - Buy & Sell Preloved Fashion',
    description:
      'Join our community marketplace for buying and selling new and preloved clothing. Find unique styles, sell your wardrobe, and connect with fashion lovers.',
  });
};

// Main content component
const MainContent = ({
  dictionary,
  locale,
}: { dictionary: Dictionary; locale: string }) => {
  return (
    <>
      <Hero dictionary={dictionary} />
      <FeaturedCollections dictionary={dictionary} />
      <TrendingProducts dictionary={dictionary} />
      <CommunityShowcase dictionary={dictionary} />
      <CategoriesCarousel dictionary={dictionary} />
      <Testimonials dictionary={dictionary} />

      {/* Sell your own section */}
      <section className="w-full border-y bg-muted/30 py-12">
        <div className="container mx-auto text-center">
          <h2 className="mb-4 font-bold text-2xl">
            Want to sell your own items?
          </h2>
          <p className="mx-auto mb-6 max-w-xl text-muted-foreground">
            List your pre-loved fashion items and connect with buyers from our
            community.
          </p>
          <Button asChild className="rounded-full px-8" size="lg">
            <Link href={`/${locale}/sell/new`}>Start Selling Now</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

const Home = async ({ params }: HomeProps) => {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return (
    <>
      <BetaBanner />
      <Suspense fallback={<div>Loading content...</div>}>
        <MainContent dictionary={dictionary} locale={locale} />
      </Suspense>
    </>
  );
};

export default Home;
