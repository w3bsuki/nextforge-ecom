import { auth, currentUser } from '@repo/auth/server';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '../../components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/design-system/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@repo/design-system/components/ui/avatar';
import { Input } from '@repo/design-system/components/ui/input';
import { Textarea } from '@repo/design-system/components/ui/textarea';
import { 
  Edit, 
  Camera, 
  User,
  Settings,
  Star,
  Check,
  MapPin,
  Calendar,
  Tag,
  ShoppingBag,
  Heart,
  MessageCircle,
  Share,
  Plus
} from 'lucide-react';

// Mock user data
const mockUserData = {
  id: "user1",
  name: "Alex Johnson",
  username: "fashionfinder",
  bio: "Fashion enthusiast and vintage collector. I sell pre-loved items in excellent condition. Fast shipping and careful packaging guaranteed!",
  location: "New York, NY",
  joinedDate: "June 2022",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
  coverUrl: "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=1200&auto=format&fit=crop",
  stats: {
    rating: 4.9,
    reviews: 84,
    followers: 156,
    following: 42,
    sales: 127,
    items: 18
  },
  badges: [
    { name: "Verified Seller", icon: Check },
    { name: "Fast Shipper", icon: ShoppingBag },
    { name: "Top Rated", icon: Star }
  ],
  listings: [
    {
      id: "item1",
      name: "Vintage Levi's Denim Jacket",
      price: 79.99,
      condition: "Gently Used",
      image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=800&auto=format&fit=crop",
      likes: 24
    },
    {
      id: "item2",
      name: "Nike Air Max Sneakers",
      price: 120.00,
      condition: "Like New",
      image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop",
      likes: 18
    },
    {
      id: "item3",
      name: "Summer Floral Dress",
      price: 45.00,
      condition: "Brand New",
      image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800&auto=format&fit=crop",
      likes: 32
    },
    {
      id: "item4",
      name: "Cashmere Sweater",
      price: 65.00,
      condition: "Gently Used",
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop",
      likes: 15
    }
  ],
  reviews: [
    {
      id: "review1",
      user: {
        name: "Emma Wilson",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
      },
      rating: 5,
      date: "2 weeks ago",
      text: "Excellent seller! The item arrived quickly and was exactly as described. Great communication throughout the process."
    },
    {
      id: "review2",
      user: {
        name: "Marcus Green",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
      },
      rating: 5,
      date: "1 month ago",
      text: "Perfect transaction. The jacket was even better than the photos showed. Would definitely buy from this seller again!"
    },
    {
      id: "review3",
      user: {
        name: "Sophia Lee",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop"
      },
      rating: 4,
      date: "2 months ago",
      text: "Good experience overall. Shipping took a bit longer than expected but the item was in great condition."
    }
  ],
  saved: [
    {
      id: "saved1",
      name: "Leather Crossbody Bag",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&auto=format&fit=crop",
      seller: "LuxeFinds"
    },
    {
      id: "saved2",
      name: "Vintage Band T-Shirt",
      price: 25.00,
      image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop",
      seller: "RetroStyle"
    }
  ]
};

export default async function ProfilePage() {
  const user = await currentUser();
  const { userId } = await auth();

  if (!userId || !user) {
    notFound();
  }

  // In a real app, we would fetch user data from the database
  const userData = mockUserData;

  return (
    <>
      <Header pages={['My Account']} page="Profile">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Share className="h-5 w-5" />
          </Button>
        </div>
      </Header>
      
      {/* Cover photo with avatar overlay */}
      <div className="relative">
        <div className="h-40 md:h-60 w-full relative">
          <Image
            src={userData.coverUrl}
            alt="Cover photo"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/50 hover:bg-black/70 text-white"
          >
            <Camera className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="absolute -bottom-16 left-4 md:left-6">
          <div className="relative">
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={userData.avatarUrl} alt={userData.name} />
              <AvatarFallback>{userData.name[0]}</AvatarFallback>
            </Avatar>
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-black/50 hover:bg-black/70 text-white"
            >
              <Camera className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* User info section */}
      <div className="mt-16 px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold">{userData.name}</h1>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                <Check className="h-3 w-3 mr-1" /> Verified
              </Badge>
            </div>
            <p className="text-muted-foreground">@{userData.username}</p>
          </div>
          <Button className="mt-2 md:mt-0" size="sm">
            <Edit className="h-4 w-4 mr-2" /> Edit Profile
          </Button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
          <div className="flex flex-col items-center justify-center p-3 bg-muted/20 rounded-lg">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-bold">{userData.stats.rating}</span>
            </div>
            <p className="text-xs text-muted-foreground">{userData.stats.reviews} Reviews</p>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-muted/20 rounded-lg">
            <div className="font-bold">{userData.stats.sales}</div>
            <p className="text-xs text-muted-foreground">Sales</p>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-muted/20 rounded-lg">
            <div className="font-bold">{userData.stats.followers}</div>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
          <div className="flex flex-col items-center justify-center p-3 bg-muted/20 rounded-lg">
            <div className="font-bold">{userData.stats.following}</div>
            <p className="text-xs text-muted-foreground">Following</p>
          </div>
        </div>
        
        <div className="mt-4 flex flex-col gap-3">
          <p className="text-sm">{userData.bio}</p>
          
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{userData.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Member since {userData.joinedDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag className="h-4 w-4" />
              <span>{userData.stats.items} Items for sale</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-1">
            {userData.badges.map((badge, index) => (
              <Badge key={index} variant="outline" className="flex items-center gap-1">
                <badge.icon className="h-3 w-3" />
                {badge.name}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      
      {/* Tabs section */}
      <div className="mt-6 px-4 md:px-6">
        <Tabs defaultValue="listings">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="listings">Listings ({userData.stats.items})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({userData.stats.reviews})</TabsTrigger>
            <TabsTrigger value="saved">Saved ({userData.saved.length})</TabsTrigger>
          </TabsList>
          
          <TabsContent value="listings" className="mt-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userData.listings.map((listing) => (
                <Link href={`/product/${listing.id}`} key={listing.id} className="block group">
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src={listing.image}
                      alt={listing.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="100vw"
                    />
                    <Badge className="absolute bottom-2 left-2 bg-black/70 hover:bg-black/70">
                      {listing.condition}
                    </Badge>
                    <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                      <Heart className="h-3 w-3 fill-white" />
                      <span>{listing.likes}</span>
                    </div>
                  </div>
                  <div className="mt-2">
                    <h3 className="font-medium text-sm line-clamp-1 group-hover:text-primary">
                      {listing.name}
                    </h3>
                    <p className="font-bold">${listing.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
              <Button 
                variant="outline" 
                className="flex flex-col items-center justify-center h-full min-h-[200px] border-dashed"
                asChild
              >
                <Link href="/sell/new">
                  <Plus className="h-8 w-8 mb-2 text-muted-foreground" />
                  <span>List New Item</span>
                </Link>
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-4">
            <div className="space-y-4">
              {userData.reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarImage src={review.user.avatar} alt={review.user.name} />
                        <AvatarFallback>{review.user.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">{review.user.name}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-3 w-3 ${i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} 
                                />
                              ))}
                              <span className="ml-1">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="mt-2 text-sm">{review.text}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="saved" className="mt-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {userData.saved.map((item) => (
                <Link href={`/product/${item.id}`} key={item.id} className="block group">
                  <div className="relative aspect-square rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      sizes="100vw"
                    />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/80 hover:bg-white"
                    >
                      <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                    </Button>
                  </div>
                  <div className="mt-2">
                    <h3 className="font-medium text-sm line-clamp-1 group-hover:text-primary">
                      {item.name}
                    </h3>
                    <div className="flex justify-between items-center">
                      <p className="font-bold">${item.price.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{item.seller}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
} 