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
    <section className="w-full bg-background py-16">
      <div className="container mx-auto">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-1 font-bold text-3xl tracking-tight">
              Shop by Collection
            </h2>
            <p className="text-muted-foreground">
              Explore our curated collections for every style and occasion
            </p>
          </div>
          <Button variant="link" className="flex items-center gap-1" asChild>
            <Link href="/collections">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group relative flex aspect-[1/1] flex-col items-center justify-center overflow-hidden rounded-xl border bg-card p-8 text-center shadow-sm transition-all hover:shadow-md"
            >
              <h3 className="mb-3 font-bold text-3xl tracking-tight transition-transform duration-300 group-hover:scale-105">
                {collection.title}
              </h3>
              <div className="h-px w-12 bg-foreground/20 transition-all duration-300 group-hover:w-24 group-hover:bg-foreground/40" />
              <p className="mt-3 text-muted-foreground text-sm transition-colors duration-300">
                {collection.description}
              </p>
              <div className="absolute bottom-8 flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span className="font-medium text-sm">Shop Now</span>
                <ArrowRight className="ml-1 h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
