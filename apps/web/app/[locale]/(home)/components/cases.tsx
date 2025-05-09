'use client';

import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@repo/design-system/components/ui/carousel';
import { Badge } from '@repo/design-system/components/ui/badge';
import type { Dictionary } from '@repo/internationalization';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type CategoriesProps = {
  dictionary: Dictionary;
};

// Mock clothing categories
const clothingCategories = [
  { 
    name: 'Women\'s Fashion',
    image: 'https://images.unsplash.com/photo-1618375531912-867984bdfd87?q=80&w=2787&auto=format&fit=crop',
    slug: 'womens-fashion',
    itemCount: 1240
  },
  { 
    name: 'Men\'s Apparel',
    image: 'https://images.unsplash.com/photo-1552831388-6a0b3575b32a?q=80&w=2787&auto=format&fit=crop',
    slug: 'mens-apparel',
    itemCount: 893
  },
  { 
    name: 'Vintage',
    image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=2835&auto=format&fit=crop',
    slug: 'vintage',
    itemCount: 512
  },
  { 
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2835&auto=format&fit=crop',
    slug: 'accessories',
    itemCount: 745
  },
  { 
    name: 'Footwear',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=2760&auto=format&fit=crop',
    slug: 'footwear',
    itemCount: 628
  },
  { 
    name: 'Designer',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2940&auto=format&fit=crop',
    slug: 'designer',
    itemCount: 384
  },
  { 
    name: 'Sustainable',
    image: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=2770&auto=format&fit=crop',
    slug: 'sustainable',
    itemCount: 219
  },
  { 
    name: 'Streetwear',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?q=80&w=2940&auto=format&fit=crop',
    slug: 'streetwear',
    itemCount: 472
  }
];

export const Cases = ({ dictionary }: CategoriesProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      if (api.selectedScrollSnap() + 1 === api.scrollSnapList().length) {
        setCurrent(0);
        api.scrollTo(0);
      } else {
        api.scrollNext();
        setCurrent(current + 1);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [api, current]);

  return (
    <div className="w-full py-24 lg:py-40 bg-muted/20">
      <div className="container mx-auto">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <Badge variant="outline" className="text-xs font-medium text-primary">
                Explore Categories
              </Badge>
              <h2 className="text-left font-bold text-3xl tracking-tighter md:text-5xl">
                {dictionary.web.home.cases.title || "Discover Your Style"}
              </h2>
              <p className="text-muted-foreground max-w-xl">
                Browse our curated collection of fashion categories from today's top sellers
              </p>
            </div>
            <Link 
              href="/categories" 
              className="text-sm font-medium text-primary flex items-center gap-1 hover:underline"
            >
              View all categories <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          
          <div className="relative">
            <Carousel 
              setApi={setApi} 
              className="w-full" 
              opts={{
                align: "start",
                loop: true,
              }}
            >
              <CarouselContent>
                {clothingCategories.map((category, index) => (
                  <CarouselItem className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4" key={index}>
                    <Link href={`/categories/${category.slug}`}>
                      <div className="group relative overflow-hidden rounded-xl">
                        <div 
                          className="aspect-[3/4] bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                          style={{ backgroundImage: `url(${category.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                        <div className="absolute bottom-0 left-0 p-4 text-white">
                          <h3 className="text-lg font-semibold">{category.name}</h3>
                          <p className="text-xs text-white/80">{category.itemCount} items</p>
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
              <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};
