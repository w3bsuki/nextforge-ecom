'use client';

import { Button } from '@repo/design-system/components/ui/button';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@repo/design-system/components/ui/carousel';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type CategoriesCarouselProps = {
  dictionary: Dictionary;
};

// Mock data for categories
const categories = [
  {
    id: 'vintage',
    name: 'VINTAGE',
    description: 'Timeless classics from every era',
    itemCount: 512,
    href: '/categories/vintage',
  },
  {
    id: 'designer',
    name: 'DESIGNER',
    description: 'Premium brands at accessible prices',
    itemCount: 384,
    href: '/categories/designer',
  },
  {
    id: 'sustainable',
    name: 'SUSTAINABLE',
    description: 'Eco-friendly and ethical fashion',
    itemCount: 219,
    href: '/categories/sustainable',
  },
  {
    id: 'streetwear',
    name: 'STREETWEAR',
    description: 'Urban style for everyday wear',
    itemCount: 472,
    href: '/categories/streetwear',
  },
  {
    id: 'activewear',
    name: 'ACTIVEWEAR',
    description: 'Performance apparel for active lifestyles',
    itemCount: 328,
    href: '/categories/activewear',
  },
  {
    id: 'accessories',
    name: 'ACCESSORIES',
    description: 'Complete your look with unique pieces',
    itemCount: 745,
    href: '/categories/accessories',
  },
  {
    id: 'footwear',
    name: 'FOOTWEAR',
    description: 'Shoes and boots for every occasion',
    itemCount: 628,
    href: '/categories/footwear',
  },
  {
    id: 'formal',
    name: 'FORMAL',
    description: 'Elegant attire for special events',
    itemCount: 365,
    href: '/categories/formal',
  },
];

export const CategoriesCarousel = ({ dictionary }: CategoriesCarouselProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  // Update current item when carousel changes
  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <section className="w-full bg-background py-16">
      <div className="container mx-auto">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="mb-1 font-bold text-3xl tracking-tight">
              Shop by Category
            </h2>
            <p className="text-muted-foreground">
              Explore our diverse range of clothing categories
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-muted-foreground text-sm sm:inline">
              {current} / {count}
            </span>
            <Button variant="link" className="flex items-center gap-1" asChild>
              <Link href="/categories">
                View all <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
          setApi={setApi}
        >
          <CarouselContent className="-ml-6">
            {categories.map((category) => (
              <CarouselItem
                key={category.id}
                className="basis-full pl-6 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
              >
                <Link
                  href={category.href}
                  className="group relative flex aspect-[1/1] flex-col items-center justify-center overflow-hidden rounded-xl border bg-card p-6 text-center shadow-sm transition-all hover:shadow-md"
                >
                  <h3 className="mb-3 font-bold text-xl tracking-tight transition-transform duration-300 group-hover:scale-105">
                    {category.name}
                  </h3>
                  <div className="h-px w-12 bg-foreground/20 transition-all duration-300 group-hover:w-16 group-hover:bg-foreground/40" />
                  <p className="mt-3 text-muted-foreground text-xs transition-colors duration-300">
                    {category.description}
                  </p>
                  <span className="mt-2 text-[10px] text-muted-foreground/70">
                    {category.itemCount} items
                  </span>
                  <div className="absolute bottom-6 flex items-center opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <span className="font-medium text-sm">Explore</span>
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-6 flex justify-end gap-2">
            <CarouselPrevious className="relative inset-auto" />
            <CarouselNext className="relative inset-auto" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};
