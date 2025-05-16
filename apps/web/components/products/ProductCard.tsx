'use client';

import { Heart, ShoppingCart } from 'lucide-react';
import Image from 'next/image';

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
    <div className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <a href={`/product/${id}`}>
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <button
            type="button"
            className="absolute right-2 top-2 rounded-full bg-white/80 p-2 opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Heart className="h-5 w-5" />
          </button>
        </div>
      </a>

      <div className="p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium">
            {condition}
          </span>
          <span className="text-sm text-gray-500">{size}</span>
        </div>

        <a href={`/product/${id}`} className="group-hover:underline">
          <h3 className="line-clamp-2 font-medium">{title}</h3>
        </a>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold">${price.toFixed(2)}</span>
          <span className="text-sm text-gray-500">{brand}</span>
        </div>

        <div className="mt-2 flex items-center text-sm text-gray-500">
          <span>{seller.name}</span>
          <span className="mx-1">•</span>
          <span>★ {seller.rating.toFixed(1)}</span>
        </div>
      </div>

      <div className="border-t border-gray-100 p-4 pt-3">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-md bg-black py-2 px-4 font-medium text-white hover:bg-gray-800"
        >
          <ShoppingCart className="h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
