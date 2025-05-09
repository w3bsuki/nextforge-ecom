'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Button } from '@repo/design-system/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@repo/design-system/components/ui/tooltip';

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  sellerName: string;
  sellerAvatar?: string;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isSale?: boolean;
  isFeatured?: boolean;
}

export const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  sellerName,
  sellerAvatar,
  rating,
  reviewCount,
  isNew = false,
  isSale = false,
  isFeatured = false,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  return (
    <div 
      className="group relative rounded-lg overflow-hidden border bg-background transition-all duration-200 hover:shadow-md"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {isNew && (
          <Badge variant="secondary" className="bg-blue-500 text-white hover:bg-blue-600">
            New
          </Badge>
        )}
        {isSale && (
          <Badge variant="secondary" className="bg-red-500 text-white hover:bg-red-600">
            {discount}% OFF
          </Badge>
        )}
        {isFeatured && (
          <Badge variant="secondary" className="bg-purple-500 text-white hover:bg-purple-600">
            Featured
          </Badge>
        )}
      </div>
      
      {/* Quick actions */}
      <div 
        className={`absolute right-3 top-3 z-10 flex flex-col gap-2 transition-opacity duration-200 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
                onClick={(e) => {
                  e.preventDefault();
                  setIsWishlisted(!isWishlisted);
                }}
              >
                <Heart 
                  className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-700'}`}
                />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Add to wishlist</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
              >
                <ShoppingCart className="h-4 w-4 text-gray-700" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Add to cart</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href={`/product/${id}`}>
                <Button
                  size="icon"
                  variant="secondary"
                  className="h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white"
                >
                  <Eye className="h-4 w-4 text-gray-700" />
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="left">
              <p>Quick view</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      {/* Product image */}
      <Link href={`/product/${id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </Link>
      
      {/* Product info */}
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          {sellerAvatar && (
            <Image
              src={sellerAvatar}
              alt={sellerName}
              width={20}
              height={20}
              className="rounded-full"
            />
          )}
          <p className="text-xs text-muted-foreground">{sellerName}</p>
        </div>
        
        <Link href={`/product/${id}`} className="block">
          <h3 className="line-clamp-2 font-medium text-base group-hover:text-primary">{name}</h3>
        </Link>
        
        <div className="mt-2 flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-base">{formatPrice(price)}</span>
              {originalPrice && (
                <span className="text-muted-foreground text-sm line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-1 mt-1">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`h-3 w-3 ${
                      i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({reviewCount})</span>
            </div>
          </div>
          
          <Button size="sm" variant="outline" className="ml-auto h-8">
            <ShoppingCart className="mr-1 h-3.5 w-3.5" />
            <span className="text-xs">Add</span>
          </Button>
        </div>
      </div>
    </div>
  );
}; 