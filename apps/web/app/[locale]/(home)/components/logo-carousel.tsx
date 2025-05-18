'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@repo/design-system/components/ui/carousel';
import AutoScroll from 'embla-carousel-auto-scroll';
import { useEffect, useState } from 'react';

const LogoCarousel = () => {
  // To avoid hydration mismatch, we'll load the component after mounting
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const logos = [
    {
      id: 'logo-1',
      description: 'Logo 1',
      image: 'https://shadcnblocks.com/images/block/logos/astro-wordmark.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-2',
      description: 'Logo 2',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-1.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-3',
      description: 'Logo 3',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-2.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-4',
      description: 'Logo 4',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-3.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-5',
      description: 'Logo 5',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-4.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-6',
      description: 'Logo 6',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-5.svg',
      className: 'h-5 w-auto',
    },
    {
      id: 'logo-7',
      description: 'Logo 7',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-6.svg',
      className: 'h-7 w-auto',
    },
    {
      id: 'logo-8',
      description: 'Logo 8',
      image:
        'https://shadcnblocks.com/images/block/logos/company/fictional-company-logo-7.svg',
      className: 'h-7 w-auto',
    },
  ];

  if (!isClient) {
    return null; // Return null on server-side
  }

  return (
    <div className="mt-12 mb-4">
      <div className="mx-auto mb-6 flex w-fit items-center justify-center gap-4 rounded-full bg-muted px-4 py-2 tracking-tight transition-all ease-in-out">
        <span className="inline-block size-3 rounded-full bg-primary" />
        <p className="text-foreground">Trusted by brands worldwide</p>
      </div>

      <div className="relative mx-auto flex items-center justify-center">
        <Carousel
          opts={{ loop: true }}
          plugins={[
            AutoScroll({
              playOnInit: true,
              speed: 0.7,
            }),
          ]}
          className="w-full"
        >
          <CarouselContent className="ml-0">
            {logos.map((logo, index) => (
              <CarouselItem
                key={logo.id}
                className="relative flex h-24 basis-1/2 justify-center border border-gray-200 border-r-0 pl-0 sm:basis-1/4 md:basis-1/3 lg:basis-1/6"
              >
                <div className="flex flex-col items-center justify-center lg:mx-10">
                  <p className="absolute top-2 left-2 text-muted-foreground text-xs tracking-tighter">
                    {(index + 1).toString().padStart(2, '0')}
                  </p>
                  <img
                    src={logo.image}
                    alt={logo.description}
                    className={logo.className}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </div>
  );
};

export { LogoCarousel };
