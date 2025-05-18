import type { Dictionary } from '@repo/internationalization';
import {
  Award,
  MessageCircle,
  Repeat,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';

type FeaturesProps = {
  dictionary: Dictionary;
};

export const Features = ({ dictionary }: FeaturesProps) => (
  <div className="w-full bg-muted/30 py-24 lg:py-32">
    <div className="container mx-auto">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="flex flex-col gap-3">
            <p className="font-medium text-primary text-sm uppercase tracking-wider">
              WHY CHOOSE US
            </p>
            <h2 className="max-w-xl text-center font-bold text-3xl tracking-tighter md:text-5xl">
              The Better Way to Buy & Sell Clothes
            </h2>
            <p className="mt-2 max-w-2xl text-center text-muted-foreground">
              Join thousands of fashion lovers in our community-driven
              marketplace
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Buyer Protection
              </h3>
              <p className="text-base text-muted-foreground">
                Every purchase is protected through our secure payment system
                and buyer guarantee.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Truck className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Easy Shipping
              </h3>
              <p className="text-base text-muted-foreground">
                Simple shipping options with tracking for both buyers and
                sellers.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Tag className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Fair Pricing
              </h3>
              <p className="text-base text-muted-foreground">
                No hidden fees. Low commission rates that benefit both buyers
                and sellers.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Award className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Trusted Sellers
              </h3>
              <p className="text-base text-muted-foreground">
                Verified user profiles with reviews and ratings to ensure
                reliable transactions.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Community Focus
              </h3>
              <p className="text-base text-muted-foreground">
                Connect with other fashion enthusiasts through our social
                features.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-lg border border-gray-200/50 bg-background p-6 shadow-sm transition-all hover:border-primary/30 hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <Repeat className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="font-medium text-xl tracking-tight">
                Sustainable Fashion
              </h3>
              <p className="text-base text-muted-foreground">
                Support circular fashion by giving clothes a second life and
                reducing waste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
