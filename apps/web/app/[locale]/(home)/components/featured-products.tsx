'use client';

import type { ProductCardProps } from '@/components/product-card';
import { ProductGrid } from '@/components/product-grid';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type FeaturedProductsProps = {
  dictionary: Dictionary;
};

// Sample product data
const mockProducts: ProductCardProps[] = [
  {
    id: '1',
    name: 'Vintage Denim Jacket with Embroidered Patches',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=2787&auto=format&fit=crop',
    sellerName: 'Vintage Vault',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 128,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Premium Cotton T-Shirt - Sustainable Collection',
    price: 39.99,
    originalPrice: 49.99,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2880&auto=format&fit=crop',
    sellerName: 'EcoThreads',
    sellerAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 213,
    isSale: true,
  },
  {
    id: '3',
    name: 'Designer Leather Crossbody Bag',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=2874&auto=format&fit=crop',
    sellerName: 'LuxeFinds',
    sellerAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 84,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Handcrafted Gold Minimalist Earrings',
    price: 54.99,
    originalPrice: 74.99,
    image:
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=2070&auto=format&fit=crop',
    sellerName: 'Artisan Jewelry',
    sellerAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 156,
    isSale: true,
  },
  {
    id: '5',
    name: 'Limited Edition Sneakers - Urban Series',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2787&auto=format&fit=crop',
    sellerName: 'StreetKicks',
    sellerAvatar:
      'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1374&auto=format&fit=crop',
    rating: 4.5,
    reviewCount: 92,
    isNew: true,
  },
  {
    id: '6',
    name: 'Vintage Polaroid Camera - Fully Restored',
    price: 299.99,
    image:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=2070&auto=format&fit=crop',
    sellerName: 'RetroTech',
    sellerAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 47,
    isFeatured: true,
  },
  {
    id: '7',
    name: 'Linen Summer Dress with Embroidery',
    price: 85.99,
    originalPrice: 112.99,
    image:
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=2034&auto=format&fit=crop',
    sellerName: 'BohoChic',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 109,
    isSale: true,
  },
  {
    id: '8',
    name: 'Merino Wool Scarf - Handwoven',
    price: 49.99,
    image:
      'https://images.unsplash.com/photo-1520903304654-28bd128e4edd?q=80&w=2788&auto=format&fit=crop',
    sellerName: 'Artisan Crafts',
    sellerAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 73,
    isNew: true,
  },
];

export const FeaturedProducts = ({ dictionary }: FeaturedProductsProps) => {
  // Simulate loading state
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState<ProductCardProps[]>([]);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full bg-background py-24 lg:py-32">
      <div className="container mx-auto">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <Badge
                variant="outline"
                className="font-medium text-primary text-xs"
              >
                Featured Collection
              </Badge>
              <h2 className="text-left font-bold text-3xl tracking-tighter md:text-5xl">
                {dictionary.web.home.features?.title || 'Shop Our Favorites'}
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Discover our curated selection of trending products from top
                sellers
              </p>
            </div>
            <Link
              href="/shop"
              className="flex items-center gap-1 font-medium text-primary text-sm hover:underline"
            >
              View all products <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <ProductGrid products={products} isLoading={isLoading} columns={4} />

          <div className="text-center">
            <Button asChild className="px-8">
              <Link href="/shop">Browse all products</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
