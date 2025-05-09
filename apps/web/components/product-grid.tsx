'use client';

import { ProductCard, type ProductCardProps } from './product-card';
import { Skeleton } from '@repo/design-system/components/ui/skeleton';

interface ProductGridProps {
  products: ProductCardProps[];
  isLoading?: boolean;
  columns?: 2 | 3 | 4;
}

export const ProductGrid = ({
  products = [],
  isLoading = false,
  columns = 4,
}: ProductGridProps) => {
  // Define grid column classes based on the columns prop
  const gridColumnClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
  }[columns];

  if (isLoading) {
    return (
      <div className={`grid ${gridColumnClass} gap-4 md:gap-6`}>
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <h3 className="text-xl font-medium">No products found</h3>
        <p className="mt-2 text-muted-foreground">
          Try adjusting your search or filter to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridColumnClass} gap-4 md:gap-6`}>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};

// Skeleton loader for product cards
const ProductCardSkeleton = () => {
  return (
    <div className="rounded-lg border bg-background overflow-hidden">
      {/* Image skeleton */}
      <Skeleton className="aspect-square w-full" />
      
      {/* Content skeletons */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-3 w-24" />
        </div>
        
        <Skeleton className="h-5 w-full" />
        <Skeleton className="h-5 w-3/4" />
        
        <div className="flex items-center justify-between pt-1">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-8 w-16 rounded" />
        </div>
      </div>
    </div>
  );
}; 