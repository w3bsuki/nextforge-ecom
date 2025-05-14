'use client';

import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

type FeaturedCollectionsProps = {
  dictionary: Dictionary;
};

// Featured collection data
const collections = [
  {
    id: 'womens',
    title: 'WOMEN',
    description: "Discover the latest trends in women's fashion",
    href: '/women',
  },
  {
    id: 'mens',
    title: 'MEN',
    description: "Elevate your style with our men's collection",
    href: '/men',
  },
  {
    id: 'kids',
    title: 'KIDS',
    description: 'Stylish and comfortable clothing for the little ones',
    href: '/kids',
  },
  {
    id: 'accessories',
    title: 'ACCESSORIES',
    description: 'Complete your look with our stylish accessories',
    href: '/accessories',
  },
];

export const FeaturedCollections = ({
  dictionary,
}: FeaturedCollectionsProps) => {
  return (
    <section className="w-full bg-background py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex flex-col items-center text-center md:mb-12">
          <h2 className="mb-3 font-bold text-3xl tracking-tight md:text-4xl">
            Shop by Collection
          </h2>
          <p className="mb-6 max-w-3xl text-base text-muted-foreground leading-relaxed md:text-lg">
            Explore our curated collections for every style and occasion
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-4 md:gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group relative flex aspect-[1/1.1] flex-col items-center justify-center overflow-hidden rounded-xl border bg-card p-6 text-center shadow-sm transition-all hover:border-primary/20 hover:shadow-md sm:p-8 md:p-10"
            >
              <h3 className="mb-3 font-bold text-2xl tracking-tight transition-transform duration-300 group-hover:scale-105 group-hover:text-primary md:mb-4 md:text-3xl">
                {collection.title}
              </h3>
              <div className="h-px w-12 bg-foreground/20 transition-all duration-300 group-hover:w-20 group-hover:bg-primary/40 md:w-16 md:group-hover:w-28" />
              <p className="mt-3 max-w-[85%] text-muted-foreground text-sm transition-colors duration-300 md:mt-4 md:text-base">
                {collection.description}
              </p>
              <div className="absolute bottom-6 flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100 sm:bottom-8 md:bottom-10">
                <span className="font-medium text-primary text-sm md:text-base">
                  Shop Now
                </span>
                <ArrowRight className="ml-1 h-4 w-4 text-primary md:ml-1.5 md:h-5 md:w-5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center md:mt-10">
          <Button
            className="rounded-full px-6 py-2 text-sm md:px-8 md:text-base"
            asChild
          >
            <Link href="/collections">
              Explore All Collections{' '}
              <ArrowRight className="ml-1 h-3.5 w-3.5 md:ml-2 md:h-4 md:w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
