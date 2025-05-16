'use client';

import { cn } from '@repo/design-system/lib/utils';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from '@repo/design-system/components/ui/navigation-menu';

import {} from '@radix-ui/react-dialog';

import {
  Sheet as SheetComponent,
  SheetContent as SheetContentComponent,
  SheetDescription as SheetDescriptionComponent,
  SheetHeader as SheetHeaderComponent,
  SheetTitle as SheetTitleComponent,
  SheetTrigger as SheetTriggerComponent,
} from '@repo/design-system/components/ui/sheet';

import { Button } from '@repo/design-system/components/ui/button';
import { Input } from '@repo/design-system/components/ui/input';
import { Menu } from 'lucide-react';

const mainNav = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'Features',
    href: '/features',
  },
  {
    title: 'Pricing',
    href: '/pricing',
  },
  {
    title: 'Blog',
    href: '/blog',
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
        isScrolled && 'shadow-sm'
      )}
    >
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex items-center md:hidden">
          <SheetComponent>
            <SheetTriggerComponent asChild>
              <Button variant="ghost" size="icon" className="mr-2">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTriggerComponent>
            <SheetContentComponent
              side="left"
              className="w-[300px] sm:w-[400px]"
            >
              <SheetHeaderComponent>
                <SheetTitleComponent>Navigation</SheetTitleComponent>
                <SheetDescriptionComponent>
                  Explore our platform features and resources.
                </SheetDescriptionComponent>
              </SheetHeaderComponent>
              <nav className="mt-4 flex flex-col space-y-4">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'font-medium text-sm transition-colors hover:text-primary',
                      pathname === item.href
                        ? 'font-medium text-foreground'
                        : 'text-foreground/60'
                    )}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
            </SheetContentComponent>
          </SheetComponent>
        </div>

        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">NEXT FORGE</span>
          </Link>
          <NavigationMenu>
            <NavigationMenuList>
              {mainNav.map((item) => (
                <NavigationMenuItem key={item.href}>
                  <NavigationMenuLink
                    href={item.href}
                    className={cn(
                      navigationMenuTriggerStyle(),
                      'font-medium text-sm transition-colors hover:text-primary',
                      pathname === item.href
                        ? 'font-medium text-foreground'
                        : 'text-foreground/60'
                    )}
                  >
                    {item.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <Input
              type="search"
              placeholder="Search..."
              className="w-full md:w-[200px] lg:w-[300px]"
            />
          </div>
          <nav className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/sign-in">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/sign-up">Sign Up</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
