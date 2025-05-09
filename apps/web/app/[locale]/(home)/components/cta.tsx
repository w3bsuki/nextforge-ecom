import { env } from '@/env';
import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight, Upload, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

type CTAProps = {
  dictionary: Dictionary;
};

export const CTA = ({ dictionary }: CTAProps) => (
  <div className="w-full py-20 lg:py-32">
    <div className="container mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-8 rounded-xl overflow-hidden border bg-gradient-to-br from-background to-muted/30">
        <div className="flex-1 p-8 md:p-12 flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="inline-flex px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
              Join Our Community
            </div>
            <h3 className="font-bold text-3xl tracking-tighter md:text-4xl lg:text-5xl">
              Ready to refresh your wardrobe?
            </h3>
            <p className="text-lg text-muted-foreground max-w-md">
              Buy and sell preloved clothes with our growing community of fashion enthusiasts. Create your profile in minutes!
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Button className="gap-2 bg-primary hover:bg-primary/90" size="lg" asChild>
              <Link href={env.NEXT_PUBLIC_APP_URL + "/sign-up"}>
                <ShoppingBag className="h-5 w-5" /> Start Shopping
              </Link>
            </Button>
            <Button className="gap-2" variant="outline" size="lg" asChild>
              <Link href={env.NEXT_PUBLIC_APP_URL + "/sign-up"}>
                <Upload className="h-5 w-5" /> Sell Your Clothes
              </Link>
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex -space-x-2">
              <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" width={32} height={32} className="rounded-full border-2 border-background" alt="User" />
              <Image src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop" width={32} height={32} className="rounded-full border-2 border-background" alt="User" />
              <Image src="https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=100&h=100&fit=crop" width={32} height={32} className="rounded-full border-2 border-background" alt="User" />
            </div>
            <p className="text-sm text-muted-foreground">Join 25,000+ members already on Threadly</p>
          </div>
        </div>
        <div className="hidden md:block relative h-full min-h-[300px] w-full md:w-2/5 bg-muted">
          <Image
            src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=2070&auto=format&fit=crop"
            alt="Clothing marketplace"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  </div>
);
