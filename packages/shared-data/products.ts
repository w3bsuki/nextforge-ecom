// Product seller interface
export interface ProductSeller {
  id?: string;
  name: string;
  avatar: string;
  rating: number;
}

// Product interface suitable for both platforms
export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice?: number | null;
  rating: number;
  totalRatings?: number;
  image: string;
  seller: ProductSeller;
  badge?: string | null;
}

// Trending products data
export const trendingProducts: Product[] = [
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
]; 