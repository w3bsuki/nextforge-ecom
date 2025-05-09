'use client';

import { Avatar } from '@repo/design-system/components/ui/avatar';
import { Button } from '@repo/design-system/components/ui/button';
import { Card } from '@repo/design-system/components/ui/card';
import type { Dictionary } from '@repo/internationalization';
import {
  ArrowRight,
  CheckCircle,
  ShoppingCart,
  Star,
  User,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type CommunityShowcaseProps = {
  dictionary: Dictionary;
};

// Mock data for community members
const communityMembers = [
  {
    id: '1',
    name: 'Sophie Williams',
    username: '@sophiestyle',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    isVerified: true,
    rating: 4.9,
    totalSales: 487,
    followers: 2540,
    products: [
      {
        id: 'p1',
        title: "Vintage 90s Levi's Denim Jacket",
        image:
          'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop',
        price: 79.99,
      },
      {
        id: 'p2',
        title: 'Y2K Mini Shoulder Bag',
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop',
        price: 45.0,
      },
      {
        id: 'p3',
        title: 'Vintage Platform Boots',
        image:
          'https://images.unsplash.com/photo-1542295669297-4d352b042bca?q=80&w=1000&auto=format&fit=crop',
        price: 120.0,
      },
    ],
  },
  {
    id: '2',
    name: 'Marcus Chen',
    username: '@marcusstyle',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop',
    isVerified: true,
    rating: 4.8,
    totalSales: 312,
    followers: 1890,
    products: [
      {
        id: 'p4',
        title: 'Vintage Nike Windbreaker',
        image:
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1887&auto=format&fit=crop',
        price: 89.99,
      },
      {
        id: 'p5',
        title: 'Limited Edition Snapback',
        image:
          'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=1770&auto=format&fit=crop',
        price: 34.5,
      },
      {
        id: 'p6',
        title: 'Retro High-top Sneakers',
        image:
          'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1887&auto=format&fit=crop',
        price: 110.0,
      },
    ],
  },
  {
    id: '3',
    name: 'Olivia Thompson',
    username: '@oliviathreads',
    avatar:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1470&auto=format&fit=crop',
    isVerified: true,
    rating: 5.0,
    totalSales: 209,
    followers: 1230,
    products: [
      {
        id: 'p7',
        title: 'Organic Cotton Cardigan',
        image:
          'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop',
        price: 65.0,
      },
      {
        id: 'p8',
        title: 'Recycled Wool Scarf',
        image:
          'https://images.unsplash.com/photo-1521223346560-0c545872d614?q=80&w=1886&auto=format&fit=crop',
        price: 28.99,
      },
      {
        id: 'p9',
        title: 'Vintage Denim Skirt',
        image:
          'https://images.unsplash.com/photo-1636112753614-dd791e483494?q=80&w=1965&auto=format&fit=crop',
        price: 55.0,
      },
    ],
  },
  {
    id: '4',
    name: 'Alex Rivera',
    username: '@alexstreetwear',
    avatar:
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=1528&auto=format&fit=crop',
    isVerified: true,
    rating: 4.7,
    totalSales: 356,
    followers: 1750,
    products: [
      {
        id: 'p10',
        title: 'Vintage Leather Jacket',
        image:
          'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935&auto=format&fit=crop',
        price: 149.99,
      },
      {
        id: 'p11',
        title: 'Urban Cargo Pants',
        image:
          'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?q=80&w=1974&auto=format&fit=crop',
        price: 59.95,
      },
      {
        id: 'p12',
        title: 'Designer Hoodie',
        image:
          'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1972&auto=format&fit=crop',
        price: 85.0,
      },
    ],
  },
];

export const CommunityShowcase = ({ dictionary }: CommunityShowcaseProps) => {
  return (
    <section className="w-full bg-muted/5 py-10">
      <div className="container mx-auto">
        <div className="mb-6 flex flex-col items-center text-center">
          <h2 className="mb-2 font-bold text-3xl tracking-tight">
            Meet our Bestsellers
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Connect with our top-rated sellers sharing unique fashion finds
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {communityMembers.map((member) => (
            <Card key={member.id} className="overflow-hidden shadow-sm">
              <div className="flex items-center p-4">
                <Avatar className="h-14 w-14 border-2 border-muted">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </Avatar>
                <div className="ml-3">
                  <div className="flex items-center gap-1">
                    <h3 className="font-medium text-base">{member.name}</h3>
                    {member.isVerified && (
                      <CheckCircle className="h-3.5 w-3.5 fill-primary text-primary" />
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs">
                    {member.username}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-0.5 px-2">
                {member.products.map((product) => (
                  <div
                    key={product.id}
                    className="group relative aspect-square overflow-hidden rounded"
                  >
                    <Image
                      src={product.image}
                      alt={product.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 30vw, 80px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute right-0 bottom-0 left-0 bg-black/50 p-1">
                      <p className="line-clamp-1 font-medium text-white text-xs">
                        ${product.price.toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-1 flex items-center justify-between border-muted border-t p-3">
                <div className="flex gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{member.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-medium">
                      {member.followers >= 1000
                        ? `${(member.followers / 1000).toFixed(1)}K`
                        : member.followers}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <ShoppingCart className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="font-medium">{member.totalSales}</span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 rounded-full px-3 text-xs"
                  asChild
                >
                  <Link href={`/seller/${member.id}`}>View</Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <Button className="rounded-full px-8" asChild>
            <Link href="/community">
              Explore All Sellers <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
