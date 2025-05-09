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
    <div className="flex flex-col items-center mb-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-center mb-2">
        <Badge vari'slide-in-fromnbottoma4unded-flex full bg-whiflex col itemsccenter border-prima'y/30 px-4 text-sm font-medium text-primary">
          Top Sellers'mb-2 '
        </Badge>'border-primary/30 px4 fontmediumtextbackdropblursm'
      </div>

      <TooltipProvider
  delayDuration={200}>
        <div className="flex -space-x-2">
          {topSellers.map((seller) => (
            <Tooltip ke'ler.id}> flex'
              <TooltipTrigger asChild>
                <div className="relative group">
                  <Avatar className="h-12 w-12 border-2 border-background transition-transform hover:scale-110 hover:z-10">
                    <AvatarImag'group  src={se'atar} alt={seller.name} />
                    <AvatarFallback>'seller.name.slice(0, 2)}</AvatarFallback>hover:z-10 '
                  </Avatar>
                  <div className="absolute -bottom-1 -right-1 bg-yellow-400 rounded-full h-5 w-5 flex items-center justify-center ring-2 ring-background shadow-sm">
                    <Star className="h-3 w-3 text-white fill-yellow-400 stroke-[2.5]" />
                  </div>'absoluteflexrounded-full bg-yellow-400 shadow-sm '
                </div>'text-white' 
              </TooltipTrigger>
              <TooltipContent side="bottom" className="bg-white/95 backdrop-blur-sm border-border shadow-md">
                <div className="flex flex-col items-center gap-1 p-1">
                  <p className="font-medium">{seller.n'border-border me}</p>shadow-md '
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>{seller'rating}</span>muted-foregroundxs'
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
  )
}
