import type { Dictionary } from '@repo/internationalization';
import { ShieldCheck, Truck, Repeat, Award, MessageCircle, Tag } from 'lucide-react';

type FeaturesProps = {
  dictionary: Dictionary;
};

export const Features = ({ dictionary }: FeaturesProps) => (
  <div className="w-full py-24 lg:py-32 bg-muted/30">
    <div className="container mx-auto">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col gap-3">
            <p className="text-sm text-primary font-medium uppercase tracking-wider">
              WHY CHOOSE US
            </p>
            <h2 className="max-w-xl text-center font-bold text-3xl tracking-tighter md:text-5xl">
              The Better Way to Buy & Sell Clothes
            </h2>
            <p className="max-w-2xl text-center text-muted-foreground mt-2">
              Join thousands of fashion lovers in our community-driven marketplace
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Buyer Protection
              </h3>
              <p className="text-base text-muted-foreground">
                Every purchase is protected through our secure payment system and buyer guarantee.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Easy Shipping
              </h3>
              <p className="text-base text-muted-foreground">
                Simple shipping options with tracking for both buyers and sellers.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Tag className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Fair Pricing
              </h3>
              <p className="text-base text-muted-foreground">
                No hidden fees. Low commission rates that benefit both buyers and sellers.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Trusted Sellers
              </h3>
              <p className="text-base text-muted-foreground">
                Verified user profiles with reviews and ratings to ensure reliable transactions.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Community Focus
              </h3>
              <p className="text-base text-muted-foreground">
                Connect with other fashion enthusiasts through our social features.
              </p>
            </div>
          </div>
          
          <div className="flex flex-col gap-4 rounded-lg border border-border/50 bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/30">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Repeat className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-xl font-medium tracking-tight">
                Sustainable Fashion
              </h3>
              <p className="text-base text-muted-foreground">
                Support circular fashion by giving clothes a second life and reducing waste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
