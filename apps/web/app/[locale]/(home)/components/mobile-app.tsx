import { Button } from '@repo/design-system/components/ui/button';
import type { Dictionary } from '@repo/internationalization';
import { ArrowRight, ArrowDown, QrCode } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

type MobileAppProps = {
  dictionary: Dictionary;
};

export const MobileApp = ({ dictionary }: MobileAppProps) => (
  <div className="w-full py-24 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
    <div className="container mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 space-y-6 text-center lg:text-left">
          <div className="inline-flex px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Mobile Experience
          </div>
          <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl tracking-tighter">
            Shop On The Go With Our Mobile App
          </h2>
          <p className="text-lg text-muted-foreground max-w-md mx-auto lg:mx-0">
            Take your fashion marketplace experience anywhere with our dedicated mobile app. Buy, sell, and connect with the community from your pocket.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8">
            <Button asChild className="bg-black hover:bg-black/90 text-white h-16">
              <Link href="#" className="flex items-center">
                <div className="mr-3">
                  <svg viewBox="0 0 384 512" width="30" height="30">
                    <path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                  </svg>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs">Download on the</span>
                  <span className="text-xl font-semibold -mt-1">App Store</span>
                </div>
              </Link>
            </Button>
            
            <Button asChild className="bg-black hover:bg-black/90 text-white h-16">
              <Link href="#" className="flex items-center">
                <div className="mr-3">
                  <svg viewBox="0 0 512 512" width="30" height="30">
                    <path fill="currentColor" d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/>
                  </svg>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs">GET IT ON</span>
                  <span className="text-xl font-semibold -mt-1">Google Play</span>
                </div>
              </Link>
            </Button>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start gap-4 mt-8 pt-4 border-t border-border/50">
            <div className="bg-background p-2 rounded-lg border-2 border-muted">
              <QrCode className="h-16 w-16 text-primary" />
            </div>
            <div>
              <p className="font-medium">Scan to download</p>
              <p className="text-sm text-muted-foreground">Our app is available for iOS and Android</p>
            </div>
          </div>
        </div>
        
        <div className="flex-1 relative mx-auto">
          <div className="relative h-[600px] w-[300px] mx-auto">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-primary/5 rounded-[40px] transform rotate-6"></div>
            <div className="absolute inset-0 bg-background border-2 border-border rounded-[40px] transform -rotate-6"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Image 
                src="https://images.unsplash.com/photo-1551232864-3f0890e580d9?q=80&w=1287&auto=format&fit=crop" 
                alt="Mobile app"
                width={280}
                height={550}
                className="rounded-[32px] object-cover h-[550px]"
              />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-background rounded-full p-4 shadow-lg border border-border">
            <ArrowDown className="h-6 w-6 text-primary" />
          </div>
        </div>
      </div>
    </div>
  </div>
); 