import { auth } from '@repo/auth/server';
import { database } from '@repo/database';
import { notFound, redirect } from 'next/navigation';
import { Header } from '../components/header';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Heart } from 'lucide-react';
import { Button } from '@repo/design-system/components/ui/button';

type SearchPageProperties = {
  searchParams: Promise<{
    q: string;
  }>;
};

export const generateMetadata = async ({
  searchParams,
}: SearchPageProperties) => {
  const { q } = await searchParams;

  return {
    title: `${q} - Search results`,
    description: `Search results for ${q}`,
  };
};

const SearchPage = async ({ searchParams }: SearchPageProperties) => {
  const { q } = await searchParams;
  const products = await database.product.findMany({
    where: {
      OR: [
        {
          name: {
            contains: q,
            mode: 'insensitive'
          }
        },
        {
          description: {
            contains: q,
            mode: 'insensitive'
          }
        },
        {
          brand: {
            contains: q,
            mode: 'insensitive'
          }
        }
      ]
    },
    include: {
      seller: true,
      category: true
    }
  });
  
  const { orgId } = await auth();

  if (!orgId) {
    notFound();
  }

  if (!q) {
    redirect('/');
  }

  return (
    <>
      <Header pages={['Search']} page={`Results for "${q}"`} />
      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-12">
            <p className="text-lg text-muted-foreground">No products found for "{q}"</p>
            <Link href="/" className="text-primary hover:underline">
              Return to homepage
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <Link href={`/product/${product.id}`} key={product.id} className="block">
                <Card className="overflow-hidden h-full hover:shadow-md transition-shadow">
                  <div className="relative aspect-square">
                    <Image 
                      src={product.images[0] || '/placeholder.png'} 
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
                    <div className="flex justify-between items-start gap-2">
                      <div className="space-y-1">
                        <h3 className="font-medium line-clamp-1">{product.name}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {product.brand && `${product.brand} • `}
                          {product.category.name}
                        </p>
                        <p className="font-bold text-lg">
                          ${product.price.toFixed(2)}
                          {product.onSale && product.salePrice && (
                            <span className="ml-2 text-sm line-through text-muted-foreground">
                              ${product.salePrice.toFixed(2)}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-1">
                        <Image 
                          src={product.seller.avatar || '/placeholder-avatar.png'} 
                          alt={product.seller.name || 'Seller'}
                          width={16}
                          height={16}
                          className="rounded-full"
                        />
                        <span className="text-xs text-muted-foreground">
                          {product.seller.name}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchPage;
