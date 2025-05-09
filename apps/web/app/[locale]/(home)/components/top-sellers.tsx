'use client';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@repo/design-system/components/ui/avatar';
import { Badge } from '@repo/design-system/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@repo/design-system/components/ui/tooltip';
import { Star } from 'lucide-react';

const topSellers = [
  {
    id: '1',
    name: 'Sophie Williams',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    rating: 4.9,
    sales: 487,
  },
  {
    id: '2',
    name: 'Alex Martinez',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    rating: 4.8,
    sales: 352,
  },
  {
    id: '3',
    name: 'Emily Johnson',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    rating: 4.9,
    sales: 419,
  },
  {
    id: '4',
    name: 'Nina Patel',
    avatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop',
    rating: 4.9,
    sales: 371,
  },
  {
    id: '5',
    name: 'EcoFashion',
    avatar:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1287&auto=format&fit=crop',
    rating: 5.0,
    sales: 583,
  },
];

export function TopSellers() {
  return (
    <div className="slide-in-from-bottom-4 mb-6 flex animate-in flex-col items-center duration-500">
      <div className="mb-2 flex justify-center">
        <Badge variant="secondary">Top Sellers</Badge>
      </div>

      <TooltipProvider delayDuration={200}>
        <div className="-space-x-2 flex">
          {topSellers.map((seller) => (
            <Tooltip key={seller.id}>
              <TooltipTrigger asChild>
                <div className="group relative">
                  <Avatar className="h-12 w-12 border-2 border-background transition-transform hover:z-10 hover:scale-110">
                    <AvatarImage src={seller.avatar} alt={seller.name} />
                    <AvatarFallback>{seller.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div className="-bottom-1 -right-1 absolute flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 shadow-sm ring-2 ring-background">
                    <Star className="h-3 w-3 fill-yellow-400 stroke-[2.5] text-white" />
                  </div>
                </div>
              </TooltipTrigger>
              <TooltipContent
                side="bottom"
                className="border-border bg-white/95 shadow-md backdrop-blur-sm"
              >
                <div className="flex flex-col items-center gap-1 p-1">
                  <p className="font-medium">{seller.name}</p>
                  <div className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{seller.rating}</span>
                    <span className="mx-1">•</span>
                    <span>{seller.sales} sales</span>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
}
