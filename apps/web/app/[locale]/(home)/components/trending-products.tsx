'use client';

import { Avatar } from '@repo/design-system/components/ui/avatar';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type TrendingProductsProps = {
  dictionary: Dictionary;
};

// Mock data for trending products
const trendingProducts = [
  {
    id: '1',
    title: 'Oversized Vintage Denim Jacket',
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.8,
    totalRatings: 124,
    image:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop',
    seller: {
      name: 'VintageFinds',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
      rating: 4.9,
    },
    badge: 'Trending',
  },
  {
    id: '2',
    title: 'Wool Blend Peacoat',
    price: 149.5,
    originalPrice: null,
    rating: 4.6,
    totalRatings: 89,
    image:
      'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1887&auto=format&fit=crop',
    seller: {
      name: 'ModernWardrobe',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop',
      rating: 4.7,
    },
    badge: null,
  },
  {
    id: '3',
    title: 'Handmade Leather Crossbody Bag',
    price: 95.0,
    originalPrice: 120.0,
    rating: 4.9,
    totalRatings: 217,
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1969&auto=format&fit=crop',
    seller: {
      name: 'CraftedLeather',
      avatar:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1470&auto=format&fit=crop',
      rating: 5.0,
    },
    badge: 'Best Seller',
  },
  {
    id: '4',
    title: 'Cashmere Turtleneck Sweater',
    price: 189.0,
    originalPrice: null,
    rating: 4.7,
    totalRatings: 56,
    image:
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop',
    seller: {
      name: 'LuxuryEssentials',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
      rating: 4.8,
    },
    badge: null,
  },
  {
    id: '5',
    title: 'Vintage Silk Scarf',
    price: 45.0,
    originalPrice: null,
    rating: 4.4,
    totalRatings: 38,
    image:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop',
    seller: {
      name: 'SilkRoad',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      rating: 4.6,
    },
    badge: 'Limited Edition',
  },
  {
    id: '6',
    title: 'Hand-Knit Wool Beanie',
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.8,
    totalRatings: 127,
    image:
      'https://images.unsplash.com/photo-1521223346560-0c545872d614?q=80&w=1886&auto=format&fit=crop',
    seller: {
      name: 'WarmKnits',
      avatar:
        'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=1470&auto=format&fit=crop',
      rating: 4.9,
    },
    badge: 'Trending',
  },
];

export const TrendingProducts = ({ dictionary }: TrendingProductsProps) => {
  return (
    <section className="w-full bg-muted/10 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex flex-col items-center text-center md:mb-12">
          <h2 className="mb-3 font-bold text-3xl tracking-tight md:text-4xl">
            Trending Now
          </h2>
          <p className="mb-6 max-w-3xl text-base text-muted-foreground leading-relaxed md:text-lg">
            Discover what's popular in our community
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-6 lg:gap-8">
          {trendingProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:border-primary/20 hover:shadow-md"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
                  priority={product.id === '1'}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                {product.badge && (
                  <Badge className="absolute top-2 left-2 bg-black/80 text-white text-xs hover:bg-black/90">
                    {product.badge}
                  </Badge>
                )}
              </div>

              <div className="flex flex-1 flex-col p-3 md:p-4">
                <div className="mb-1 flex items-center gap-1 md:mb-2">
                  <Avatar className="h-4 w-4 md:h-5 md:w-5">
                    <Image
                      src={product.seller.avatar}
                      alt={product.seller.name}
                      fill
                      className="object-cover"
                    />
                  </Avatar>
                  <span className="truncate text-muted-foreground text-xs">
                    {product.seller.name}
                  </span>
                  <div className="ml-auto flex items-center">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="ml-0.5 font-medium text-xs">
                      {product.seller.rating}
                    </span>
                  </div>
                </div>

                <h3 className="mb-1 line-clamp-1 font-medium text-xs sm:text-sm md:mb-2 md:text-base">
                  {product.title}
                </h3>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <p className="font-bold text-xs sm:text-sm md:text-base">
                      ${product.price.toFixed(2)}
                    </p>
                    {product.originalPrice && (
                      <p className="text-muted-foreground text-xs line-through">
                        ${product.originalPrice.toFixed(2)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex justify-center md:mt-10">
          <Button
            className="rounded-full px-6 py-2 text-sm md:px-8 md:text-base"
            asChild
          >
            <Link href="/trending">
              View All Trending{' '}
              <ArrowRight className="ml-1 h-3.5 w-3.5 md:ml-2 md:h-4 md:w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
