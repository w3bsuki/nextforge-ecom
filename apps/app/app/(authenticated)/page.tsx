import { env } from '@/env';
import { auth, currentUser } from '@repo/auth/server';
import { database } from '@repo/database';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from './components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Input } from '@repo/design-system/components/ui/input';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/design-system/components/ui/tabs';
import { 
  ChevronDown, 
  Filter, 
  Search, 
  ArrowUpDown, 
  Heart,
  MessageCircle,
  Star,
  Share
} from 'lucide-react';

const title = 'Threadly - Buy & Sell Preloved Fashion';
const description = 'Your community marketplace for buying and selling new and preloved clothing.';

const CollaborationProvider = dynamic(() =>
  import('./components/collaboration-provider').then(
    (mod) => mod.CollaborationProvider
  )
);

export const metadata: Metadata = {
  title,
  description,
};

// Mock product data
const products = [
  {
    id: '1',
    name: 'Vintage Denim Jacket',
    price: 79.99,
    condition: 'Gently Used',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=800&auto=format&fit=crop',
    seller: {
      name: 'VintageLover',
      rating: 4.8,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    }
  },
  {
    id: '2',
    name: 'White Summer Dress',
    price: 45.00,
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800&auto=format&fit=crop',
    seller: {
      name: 'FashionGal',
      rating: 4.9,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    }
  },
  {
    id: '3',
    name: 'Nike Air Max Sneakers',
    price: 120.00,
    condition: 'Brand New',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop',
    seller: {
      name: 'SneakerHead',
      rating: 4.7,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    }
  },
  {
    id: '4',
    name: 'Wool Winter Coat',
    price: 135.50,
    condition: 'Gently Used',
    image: 'https://images.unsplash.com/photo-1576831438132-7b74c94396cc?w=800&auto=format&fit=crop',
    seller: {
      name: 'WinterStyle',
      rating: 4.6,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    }
  },
  {
    id: '5',
    name: 'Linen Button-up Shirt',
    price: 38.99,
    condition: 'Like New',
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&auto=format&fit=crop',
    seller: {
      name: 'MinimalistMan',
      rating: 4.9,
      avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&h=100&fit=crop'
    }
  },
  {
    id: '6',
    name: 'Vintage Band T-Shirt',
    price: 25.00,
    condition: 'Vintage',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop',
    seller: {
      name: 'RockFashion',
      rating: 4.7,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop'
    }
  }
];

const App = async () => {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  return (
    <>
      <Header pages={['Marketplace', 'Browse']} page="All Items">
        {env.LIVEBLOCKS_SECRET && (
          <CollaborationProvider orgId={user.id}>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Share className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Heart className="h-5 w-5" />
              </Button>
            </div>
          </CollaborationProvider>
        )}
      </Header>
      
      {/* Mobile-first clothing marketplace */}
      <div className="flex flex-col gap-4 p-4 md:p-6">
        {/* Search and filters */}
        <div className="flex flex-col gap-4 sticky top-0 z-10 bg-background pb-2">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search for clothes, brands, etc..." 
                className="pl-10 py-6 text-base md:text-sm rounded-full" 
              />
            </div>
            <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 rounded-full">
              <Filter className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" className="h-10 w-10 shrink-0 rounded-full">
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Category tabs - scrollable on mobile */}
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="flex h-9 w-full overflow-x-auto space-x-1 bg-muted/50 p-1 rounded-full">
              <TabsTrigger value="all" className="rounded-full flex-shrink-0">
                All Items
              </TabsTrigger>
              <TabsTrigger value="womens" className="rounded-full flex-shrink-0">
                Women's
              </TabsTrigger>
              <TabsTrigger value="mens" className="rounded-full flex-shrink-0">
                Men's
              </TabsTrigger>
              <TabsTrigger value="kids" className="rounded-full flex-shrink-0">
                Kids
              </TabsTrigger>
              <TabsTrigger value="accessories" className="rounded-full flex-shrink-0">
                Accessories
              </TabsTrigger>
              <TabsTrigger value="shoes" className="rounded-full flex-shrink-0">
                Shoes
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          {/* Condition filters - scrollable chips */}
          <div className="flex overflow-x-auto space-x-2 pb-1">
            <Badge variant="outline" className="rounded-full cursor-pointer bg-primary/10 hover:bg-primary/20 text-primary border-0">
              All Conditions
            </Badge>
            <Badge variant="outline" className="rounded-full cursor-pointer">
              Brand New
            </Badge>
            <Badge variant="outline" className="rounded-full cursor-pointer">
              Like New
            </Badge>
            <Badge variant="outline" className="rounded-full cursor-pointer">
              Gently Used
            </Badge>
            <Badge variant="outline" className="rounded-full cursor-pointer">
              Vintage
            </Badge>
          </div>
        </div>
        
        {/* Product grid - responsive from 1 column on small mobile to 3 columns on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id} className="block">
              <Card className="overflow-hidden h-full hover:shadow-md transition-shadow">
                <div className="relative aspect-square">
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Badge className="absolute bottom-2 left-2 bg-black/70 hover:bg-black/70">
                    {product.condition}
                  </Badge>
                </div>
                <CardContent className="p-3">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <h3 className="font-medium line-clamp-1">{product.name}</h3>
                      <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{product.seller.rating}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <Image 
                        src={product.seller.avatar} 
                        alt={product.seller.name}
                        width={16}
                        height={16}
                        className="rounded-full"
                      />
                      <span className="text-xs text-muted-foreground">
                        {product.seller.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <MessageCircle className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Chat</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        
        {/* Load more button */}
        <Button variant="outline" className="w-full mt-4">
          Load more items
          <ChevronDown className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </>
  );
};

export default App;
