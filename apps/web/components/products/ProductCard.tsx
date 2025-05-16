import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Heart, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  brand: string;
  condition: 'new' | 'like-new' | 'good' | 'fair';
  size: string;
  seller: {
    name: string;
    rating: number;
  };
}

export function ProductCard({
  id,
  title,
  price,
  image,
  brand,
  condition,
  size,
  seller,
}: ProductCardProps) {
  return (
    <Card className="group overflow-hidden">
      <Link href={`/product/${id}`}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute top-2 right-2 opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Heart className="h-5 w-5" />
          </Button>
        </div>
      </Link>

      <CardContent className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <Badge variant="secondary" className="text-xs">
            {condition}
          </Badge>
          <span className="text-muted-foreground text-sm">{size}</span>
        </div>

        <Link href={`/product/${id}`} className="group-hover:underline">
          <h3 className="line-clamp-2 font-medium">{title}</h3>
        </Link>

        <div className="mt-2 flex items-center justify-between">
          <span className="font-bold text-lg">${price.toFixed(2)}</span>
          <span className="text-muted-foreground text-sm">{brand}</span>
        </div>

        <div className="mt-2 flex items-center text-muted-foreground text-sm">
          <span>{seller.name}</span>
          <span className="mx-1">•</span>
          <span>★ {seller.rating.toFixed(1)}</span>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full gap-2">
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
