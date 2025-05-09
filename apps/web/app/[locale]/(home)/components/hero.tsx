import { env } from '@/env';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@repo/design-system/components/ui/avatar';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Button } from '@repo/design-system/components/ui/button';
import { Input } from '@repo/design-system/components/ui/input';
import type { Dictionary } from '@repo/internationalization';
import { Search, ShoppingBag, Star, Upload } from 'lucide-react';
import Link from 'next/link';
import { LogoCarousel } from './logo-carousel';

type HeroProps = {
  dictionary: Dictionary;
};

// Top seller data
const topSellers = [
  {
    id: '1',
    name: 'Sophie Williams',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    rating: 4.9,
  },
  {
    id: '2',
    name: 'Alex Martinez',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Emily Johnson',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 4.9,
  },
  {
    id: '4',
    name: 'Nina Patel',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    rating: 4.9,
  },
  {
    id: '5',
    name: 'EcoFashion',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1287&auto=format&fit=crop',
    rating: 5.0,
  },
];

// We're keeping these for now in case we want to reuse them elsewhere
const IsometricShoppingIcon = () => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-primary"
    aria-label="Shopping icon"
  >
    <path
      d="M64 16L34 32V64L64 80L94 64V32L64 16Z"
      fill="#F0F9FF"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path d="M64 48L54 42V50L64 56L74 50V42L64 48Z" fill="currentColor" />
    <path
      d="M44 40L54 46V54L44 48V40Z"
      fill="#BBDEFB"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M84 40L74 46V54L84 48V40Z"
      fill="#BBDEFB"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M44 60L54 66V74L44 68V60Z"
      fill="#BBDEFB"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M84 60L74 66V74L84 68V60Z"
      fill="#BBDEFB"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M64 64L54 58V74L64 80L74 74V58L64 64Z"
      fill="#E3F2FD"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M50 37L42 32L50 27L58 32L50 37Z" fill="currentColor" />
    <path d="M78 37L70 32L78 27L86 32L78 37Z" fill="currentColor" />
  </svg>
);

const IsometricRatingIcon = () => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-primary"
    aria-label="Rating icon"
  >
    <path
      d="M64 16L34 32V64L64 80L94 64V32L64 16Z"
      fill="#FFF7ED"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M64 28L46 38V58L64 68L82 58V38L64 28Z"
      fill="#FFEDD5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M64 40L58 43.5L60 50.5L64 47.5L68 50.5L70 43.5L64 40Z"
      fill="currentColor"
    />
    <path
      d="M52 54L46 57.5L48 64.5L52 61.5L56 64.5L58 57.5L52 54Z"
      fill="currentColor"
    />
    <path
      d="M76 54L70 57.5L72 64.5L76 61.5L80 64.5L82 57.5L76 54Z"
      fill="currentColor"
    />
    <path
      d="M64 50L40 64L64 78L88 64L64 50Z"
      fill="#FEF3C7"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M64 58L55 63L64 68L73 63L64 58Z" fill="currentColor" />
  </svg>
);

const IsometricCommunityIcon = () => (
  <svg
    width="64"
    height="64"
    viewBox="0 0 128 128"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-primary"
    aria-label="Community icon"
  >
    <path
      d="M64 16L34 32V64L64 80L94 64V32L64 16Z"
      fill="#ECFDF5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M54 34L40 42V54L54 62L68 54V42L54 34Z"
      fill="#D1FAE5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M74 48L60 56V68L74 76L88 68V56L74 48Z"
      fill="#D1FAE5"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path d="M54 46L47 50V51L54 55L61 51V50L54 46Z" fill="currentColor" />
    <path d="M74 60L67 64V65L74 69L81 65V64L74 60Z" fill="currentColor" />
    <path
      d="M51 48L42 56L51 64L60 56L51 48Z"
      fill="#A7F3D0"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M71 62L62 70L71 78L80 70L71 62Z"
      fill="#A7F3D0"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M61 56L55 62L61 68L67 62L61 56Z"
      fill="#A7F3D0"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

export const Hero = async ({ dictionary }: HeroProps) => (
  <div className="relative w-full overflow-hidden bg-gradient-to-b from-background to-muted/20">
    {/* Background pattern */}
    <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

    <div className="container mx-auto">
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 py-16 lg:py-28">
        {/* Top Sellers Section */}
        <div className="slide-in-from-bottom-4 mb-3 flex animate-in flex-col items-center duration-500">
          <Badge
            variant="outline"
            className="mb-3 rounded-full border-primary/30 bg-white/70 px-4 font-medium text-primary text-sm backdrop-blur-sm"
          >
            Top Sellers
          </Badge>

          <div className="-space-x-2 flex">
            {topSellers.map((seller) => (
              <div key={seller.id} className="group relative">
                <Avatar className="h-12 w-12 border-2 border-background transition-transform hover:z-10 hover:scale-110">
                  <AvatarImage src={seller.avatar} alt={seller.name} />
                  <AvatarFallback>{seller.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <div className="-bottom-1 -right-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 shadow-sm ring-2 ring-background">
                  <Star className="h-3 w-3 fill-yellow-400 stroke-[2.5] text-white" />
                </div>
                <div className="-bottom-10 -translate-x-1/2 absolute left-1/2 z-20 whitespace-nowrap rounded-md bg-white px-2 py-1 text-center text-xs opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  <p className="font-medium">{seller.name}</p>
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{seller.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h1 className="slide-in-from-bottom-5 w-full animate-in whitespace-normal bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-center font-bold text-2xl text-transparent tracking-normal duration-700 sm:text-3xl md:text-4xl lg:text-5xl">
            Buy and Sell Preloved Fashion
          </h1>
          <p className="slide-in-from-bottom-3 max-w-2xl animate-in text-center text-lg text-muted-foreground leading-relaxed tracking-tight duration-500 md:text-xl">
            Join our community to buy, sell, and discover unique fashion items
          </p>
        </div>

        {/* Category Badges - Moved above search */}
        <div className="mt-4 flex max-w-3xl flex-wrap justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80"
          >
            All Items
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80"
          >
            Brand New
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80"
          >
            Like New
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80"
          >
            Gently Used
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80"
          >
            Vintage
          </Button>
        </div>

        {/* Search Bar - with internal search button */}
        <div className="slide-in-from-bottom mt-6 w-full max-w-3xl animate-in duration-300">
          <div className="relative w-full">
            <Search className="-translate-y-1/2 absolute top-1/2 left-4 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for clothes, brands, or styles..."
              className="h-14 rounded-full border-2 border-muted-foreground/20 pr-24 pl-12 text-base shadow-sm focus:border-primary"
            />
            <Button
              size="sm"
              className="-translate-y-1/2 absolute top-1/2 right-1.5 h-10 rounded-full bg-primary px-6 shadow-sm hover:bg-primary/90"
            >
              Search
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button
            size="lg"
            className="gap-2 rounded-full bg-primary px-8 shadow-md hover:bg-primary/90"
            asChild
          >
            <Link href={`${env.NEXT_PUBLIC_APP_URL}/sign-up`}>
              <ShoppingBag className="h-5 w-5" /> Start Shopping
            </Link>
          </Button>
          <Button
            size="lg"
            className="gap-2 rounded-full px-8 shadow-md"
            variant="outline"
            asChild
          >
            <Link href={`${env.NEXT_PUBLIC_APP_URL}/sign-up`}>
              <Upload className="h-5 w-5" /> Sell Your Clothes
            </Link>
          </Button>
        </div>

        {/* Logo Carousel - replaced the isometric icons */}
        <LogoCarousel />
      </div>
    </div>
  </div>
);
