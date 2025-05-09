'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@repo/design-system/components/ui/avatar';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@repo/design-system/components/ui/carousel';
import type { Dictionary } from '@repo/internationalization';
import { Quote, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

type TestimonialsProps = {
  dictionary: Dictionary;
};

// Mock testimonials data with clothing marketplace focus
const testimonials = [
  {
    quote:
      "I've sold over 200 vintage pieces through this platform! The buyer community here really appreciates unique fashion, and I've built a loyal following for my curated collection.",
    author: {
      name: 'Sophia Chen',
      role: 'Vintage Seller',
      image:
        'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
      location: 'San Francisco, CA',
    },
    rating: 5,
  },
  {
    quote:
      'As someone passionate about sustainable fashion, I was thrilled to find a marketplace that lets me sell my upcycled creations directly to conscious consumers. The selling tools are intuitive and powerful.',
    author: {
      name: 'Marcus Johnson',
      role: 'Sustainable Fashion Designer',
      image:
        'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1374&auto=format&fit=crop',
      location: 'Portland, OR',
    },
    rating: 5,
  },
  {
    quote:
      "I found my perfect wedding outfit here! The filters made it easy to find exactly what I was looking for, and the seller was amazing with customizing it to my measurements. Couldn't be happier!",
    author: {
      name: 'Emma Rodriguez',
      role: 'Happy Shopper',
      image:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
      location: 'Miami, FL',
    },
    rating: 5,
  },
  {
    quote:
      "After years of struggling to sell my handcrafted jewelry on other platforms, I've found my home here. The focused fashion audience and seller tools have helped me grow my business by 300% in just one year.",
    author: {
      name: 'Jamal Williams',
      role: 'Accessories Designer',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
      location: 'Chicago, IL',
    },
    rating: 4,
  },
  {
    quote:
      "The authentication process for designer items gives me confidence as a buyer. I've built an amazing collection of pre-loved luxury pieces for a fraction of retail prices, and I know they're genuine.",
    author: {
      name: 'Olivia Taylor',
      role: 'Luxury Fashion Enthusiast',
      image:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop',
      location: 'New York, NY',
    },
    rating: 5,
  },
];

export const Testimonials = ({ dictionary }: TestimonialsProps) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  // Auto-rotating carousel
  useEffect(() => {
    if (!api) {
      return;
    }

    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000);

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });

    return () => clearInterval(interval);
  }, [api]);

  return (
    <div className="w-full bg-background py-16">
      <div className="container mx-auto">
        <div className="flex flex-col gap-8">
          <div className="mx-auto max-w-2xl space-y-2 text-center">
            <Badge
              variant="outline"
              className="font-medium text-primary text-xs"
            >
              Success Stories
            </Badge>
            <h2 className="font-bold text-3xl tracking-tight">
              {dictionary.web?.home?.testimonials?.title ||
                'Our Fashion Community'}
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Hear from sellers and shoppers who have found success on our
              clothing marketplace
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-5xl">
            <Carousel
              setApi={setApi}
              className="w-full"
              opts={{
                align: 'center',
                loop: true,
              }}
            >
              <CarouselContent>
                {testimonials.map((item, index) => (
                  <CarouselItem
                    className="p-3 md:basis-1/2 lg:basis-1/3"
                    key={index}
                  >
                    <Card className="h-full border shadow-sm">
                      <CardContent className="flex h-full flex-col gap-3 p-4">
                        <div className="flex items-center justify-between">
                          <Quote className="h-5 w-5 text-primary opacity-50" />
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${i < item.rating ? 'fill-yellow-500 text-yellow-500' : 'text-muted'}`}
                              />
                            ))}
                          </div>
                        </div>

                        <p className="line-clamp-4 flex-grow text-sm italic">
                          "{item.quote}"
                        </p>

                        <div className="flex items-center gap-2 border-t pt-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={item.author.image} />
                            <AvatarFallback>
                              {item.author.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold text-sm">
                              {item.author.name}
                            </p>
                            <p className="text-muted-foreground text-xs">
                              {item.author.role}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <div className="-bottom-8 absolute right-0 left-0 flex justify-center gap-1 py-2">
                {testimonials.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    className={`h-1.5 w-6 rounded-full transition-all ${current === index ? 'bg-primary' : 'bg-primary/20'}`}
                    onClick={() => api?.scrollTo(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <CarouselPrevious className="-left-4 -translate-y-1/2 absolute top-1/2 bg-background" />
              <CarouselNext className="-right-4 -translate-y-1/2 absolute top-1/2 bg-background" />
            </Carousel>
          </div>
        </div>
      </div>
    </div>
  );
};
