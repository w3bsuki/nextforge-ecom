import { auth } from '@repo/auth/server';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '../../components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Separator } from '@repo/design-system/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/design-system/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/design-system/components/ui/avatar';
import {
  Heart,
  MessageCircle,
  Share,
  Star,
  ChevronLeft,
  MapPin,
  Package,
  Shield,
  ShoppingBag,
  Check,
  Users
} from 'lucide-react';

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

// Product detail page with mobile-first approach
export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  const { userId } = await auth();

  if (!userId) {
    notFound();
  }

  // Mock product data - in a real app this would come from an API or database
  const product = {
    id,
    name: 'Vintage Levi\'s Denim Jacket - Perfect Condition',
    price: 79.99,
    originalPrice: 120.00,
    condition: 'Gently Used',
    size: 'Medium',
    brand: 'Levi\'s',
    description: 'Classic vintage Levi\'s denim jacket in excellent condition. Slightly faded for that perfect worn-in look. True to size medium, perfect for layering over t-shirts or light sweaters. Minor wear on cuffs but otherwise in fantastic shape. No stains, tears or odors. Originally purchased for $120.',
    location: 'Brooklyn, NY',
    listedDate: '2 days ago',
    images: [
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop'
    ],
    tags: ['Vintage', 'Denim', 'Outerwear', 'Jackets', '90s Style'],
    seller: {
      id: 'seller1',
      name: 'VintageLover',
      rating: 4.8,
      reviews: 127,
      memberSince: 'June 2022',
      responseRate: '98%',
      responseTime: 'Usually within 2 hours',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      verified: true,
      items: 43
    },
    shipping: {
      price: 5.99,
      estimated: '3-5 days',
      methods: ['Standard Shipping', 'Express Shipping (+$4.99)']
    },
    similarItems: [
      {
        id: 'similar1',
        name: 'Blue Denim Jacket',
        price: 65.00,
        image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'similar2',
        name: 'Vintage Wrangler Jacket',
        price: 85.50,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop'
      },
      {
        id: 'similar3',
        name: 'Oversized Denim Jacket',
        price: 72.99,
        image: 'https://images.unsplash.com/photo-1608063615781-e2ef8c73d114?q=80&w=800&auto=format&fit=crop'
      }
    ]
  };

  const discount = ((product.originalPrice - product.price) / product.originalPrice * 100).toFixed(0);

  return (
    <>
      <Header pages={['Marketplace', 'Browse']} page={product.name}>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild className="md:hidden">
            <Link href="/">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <Button variant="ghost" size="icon">
            <Share className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Heart className="h-5 w-5" />
          </Button>
        </div>
      </Header>
      
      <div className="flex flex-col md:flex-row md:gap-6 p-0 md:p-6">
        {/* Product images - fullwidth on mobile, gallery on desktop */}
        <div className="w-full md:w-2/3 md:rounded-lg md:overflow-hidden md:border">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <Badge className="absolute top-4 left-4 bg-black/70 hover:bg-black/70">
              {product.condition}
            </Badge>
            {product.originalPrice > product.price && (
              <Badge className="absolute top-4 right-4 bg-red-500 hover:bg-red-600">
                {discount}% OFF
              </Badge>
            )}
          </div>
          
          {/* Thumbnail gallery - scrollable on mobile */}
          <div className="flex overflow-x-auto space-x-2 p-2 bg-muted/20">
            {product.images.map((image, index) => (
              <div 
                key={index} 
                className={`w-16 h-16 flex-shrink-0 rounded-md overflow-hidden border-2 ${index === 0 ? 'border-primary' : 'border-transparent'}`}
              >
                <Image
                  src={image}
                  alt={`${product.name} - view ${index + 1}`}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Product details */}
        <div className="w-full md:w-1/3 p-4 md:p-0">
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">{product.name}</h1>
              </div>
              <div className="flex items-baseline mt-1">
                <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
                {product.originalPrice > product.price && (
                  <span className="ml-2 text-sm line-through text-muted-foreground">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
            
            {/* Quick details */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">{product.size}</Badge>
              <Badge variant="outline">{product.brand}</Badge>
              <Badge variant="outline">{product.condition}</Badge>
              <Badge variant="outline" className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {product.location}
              </Badge>
            </div>
            
            {/* Action buttons - full width on mobile */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button className="w-full sm:flex-1 gap-2">
                <ShoppingBag className="h-4 w-4" /> Buy Now
              </Button>
              <Button variant="outline" className="w-full sm:flex-1 gap-2">
                <MessageCircle className="h-4 w-4" /> Message Seller
              </Button>
            </div>
            
            {/* Shipping info */}
            <div className="pt-4">
              <h3 className="font-medium flex items-center gap-2">
                <Package className="h-4 w-4" /> Shipping
              </h3>
              <div className="mt-2 text-sm space-y-1">
                <p className="flex justify-between">
                  <span>Standard shipping</span>
                  <span className="font-medium">${product.shipping.price.toFixed(2)}</span>
                </p>
                <p className="text-muted-foreground">Estimated delivery: {product.shipping.estimated}</p>
              </div>
            </div>
            
            {/* Seller info */}
            <Card className="mt-4">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={product.seller.avatar} alt={product.seller.name} />
                      <AvatarFallback>{product.seller.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center">
                        <p className="font-medium">{product.seller.name}</p>
                        {product.seller.verified && (
                          <Badge variant="secondary" className="ml-2 h-5 bg-primary/10 text-primary">
                            <Check className="h-3 w-3 mr-1" /> Verified
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                        <span>{product.seller.rating} · {product.seller.reviews} reviews</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href={`/seller/${product.seller.id}`}>
                      View
                    </Link>
                  </Button>
                </div>
                <div className="mt-3 text-xs text-muted-foreground grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>Member since {product.seller.memberSince}</span>
                  </div>
                  <div>
                    <span>Response rate: {product.seller.responseRate}</span>
                  </div>
                  <div>
                    <span>Items for sale: {product.seller.items}</span>
                  </div>
                  <div>
                    <span>{product.seller.responseTime}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Protection badge */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground border rounded-lg p-3 mt-4">
              <Shield className="h-4 w-4 text-primary" />
              <p>
                <span className="font-medium text-foreground">Buyer Protection:</span> Get a refund if item doesn't arrive or isn't as described
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Product tabs - full width */}
      <div className="px-4 md:px-6 mt-6">
        <Tabs defaultValue="details">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="seller">Seller</TabsTrigger>
          </TabsList>
          <TabsContent value="details" className="p-4 bg-muted/20 rounded-b-lg">
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-line">{product.description}</p>
            
            <div className="mt-4">
              <h3 className="font-medium mb-2">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {product.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="rounded-full">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="mt-4">
              <h3 className="font-medium mb-2">Listed</h3>
              <p className="text-sm text-muted-foreground">{product.listedDate}</p>
            </div>
          </TabsContent>
          <TabsContent value="shipping" className="p-4 bg-muted/20 rounded-b-lg">
            <h3 className="font-medium mb-2">Shipping Options</h3>
            <div className="space-y-3">
              {product.shipping.methods.map((method, index) => (
                <div key={index} className="flex justify-between items-center p-2 border rounded-lg">
                  <div>
                    <p className="font-medium">{method}</p>
                    <p className="text-sm text-muted-foreground">
                      Estimated delivery: {product.shipping.estimated}
                    </p>
                  </div>
                  <p className="font-medium">
                    ${index === 0 ? product.shipping.price.toFixed(2) : (product.shipping.price + 4.99).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-muted-foreground mt-4">
              All orders are processed and shipped within 1-2 business days.
              Tracking information will be provided once the item has been shipped.
            </p>
          </TabsContent>
          <TabsContent value="seller" className="p-4 bg-muted/20 rounded-b-lg">
            <div className="flex items-center gap-3 mb-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={product.seller.avatar} alt={product.seller.name} />
                <AvatarFallback>{product.seller.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center">
                  <h3 className="font-medium text-lg">{product.seller.name}</h3>
                  {product.seller.verified && (
                    <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary">
                      <Check className="h-3 w-3 mr-1" /> Verified
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>{product.seller.rating} · {product.seller.reviews} reviews</span>
                </div>
                <p className="text-sm text-muted-foreground">Member since {product.seller.memberSince}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm mb-4">
              <div className="p-3 border rounded-lg">
                <p className="text-muted-foreground">Response Rate</p>
                <p className="font-medium">{product.seller.responseRate}</p>
              </div>
              <div className="p-3 border rounded-lg">
                <p className="text-muted-foreground">Response Time</p>
                <p className="font-medium">{product.seller.responseTime}</p>
              </div>
              <div className="p-3 border rounded-lg">
                <p className="text-muted-foreground">Items for Sale</p>
                <p className="font-medium">{product.seller.items}</p>
              </div>
              <div className="p-3 border rounded-lg">
                <p className="text-muted-foreground">Positive Feedback</p>
                <p className="font-medium">97%</p>
              </div>
            </div>
            
            <Button className="w-full">View All Items from Seller</Button>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Similar items - scrollable on mobile */}
      <div className="px-4 md:px-6 mt-8 mb-8">
        <h2 className="text-xl font-semibold mb-4">Similar Items</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {product.similarItems.map((item) => (
            <Link href={`/product/${item.id}`} key={item.id} className="block group">
              <div className="relative aspect-square rounded-lg overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="mt-2">
                <h3 className="font-medium text-sm line-clamp-1 group-hover:text-primary">
                  {item.name}
                </h3>
                <p className="font-bold">${item.price.toFixed(2)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
} 