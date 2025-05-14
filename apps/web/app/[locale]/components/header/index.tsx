'use client';

import { env } from '@/env';
import { ModeToggle } from '@repo/design-system/components/mode-toggle';
import { Button } from '@repo/design-system/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@repo/design-system/components/ui/navigation-menu';
import {
  ChevronDown as ChevronDownIcon,
  Clock,
  Heart,
  Menu,
  MoveRight,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Input } from '@repo/design-system/components/ui/input';
import type { Dictionary } from '@repo/internationalization';
import Image from 'next/image';
import { LanguageSwitcher } from './language-switcher';
import Logo from './logo.svg';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@repo/design-system/components/ui/dropdown-menu';

type HeaderProps = {
  dictionary: Dictionary;
};

export const Header = ({ dictionary }: HeaderProps) => {
  // Categories with dropdowns
  const categoryMenuItems = [
    {
      title: dictionary.web.header.women || 'Women',
      href: '/women',
      items: [
        { title: 'Tops', href: '/women/tops' },
        { title: 'Dresses', href: '/women/dresses' },
        { title: 'Pants', href: '/women/pants' },
        { title: 'Jackets', href: '/women/jackets' },
        { title: 'Shoes', href: '/women/shoes' },
        { title: 'Accessories', href: '/women/accessories' }
      ]
    },
    {
      title: dictionary.web.header.men || 'Men',
      href: '/men',
      items: [
        { title: 'Shirts', href: '/men/shirts' },
        { title: 'Pants', href: '/men/pants' },
        { title: 'Jackets', href: '/men/jackets' },
        { title: 'Shoes', href: '/men/shoes' },
        { title: 'Accessories', href: '/men/accessories' }
      ]
    },
    {
      title: dictionary.web.header.kids || 'Kids',
      href: '/kids',
      items: [
        { title: 'Boys', href: '/kids/boys' },
        { title: 'Girls', href: '/kids/girls' },
        { title: 'Baby', href: '/kids/baby' },
        { title: 'Shoes', href: '/kids/shoes' },
        { title: 'Accessories', href: '/kids/accessories' }
      ]
    }
  ];

  // Simple navigation items
  const simpleNavItems = [
    {
      title: dictionary.web.header.home || 'Home',
      href: '/',
    },
    {
      title: dictionary.web.header.sale || 'Sale',
      href: '/sale',
    },
    {
      title: dictionary.web.header.newIn || 'New In',
      href: '/new-in',
    },
  ];

  const [isOpen, setOpen] = useState(false);
  // Add state for mobile category submenus
  const [openSubmenus, setOpenSubmenus] = useState<{[key: string]: boolean}>({});
  
  // Toggle submenu function
  const toggleSubmenu = (categoryTitle: string) => {
    setOpenSubmenus(prev => ({
      ...prev,
      [categoryTitle]: !prev[categoryTitle]
    }));
  };

  // Safely get category title with fallback for toLowerCase()
  const getCategoryTitle = (title: string) => {
    return title ? title.toLowerCase() : '';
  };

  // Safely handle app URL with fallback
  const getAppUrl = () => {
    try {
      return env.NEXT_PUBLIC_APP_URL || 'http://localhost:4000';
    } catch (error) {
      return 'http://localhost:4000';
    }
  };

  return (
    <header className="sticky top-0 left-0 z-40 w-full border-b bg-background">
      <div className="container relative mx-auto flex min-h-20 flex-row items-center gap-4">
        {/* Mobile menu trigger */}
        <div className="flex lg:hidden">
          <Button variant="ghost" onClick={() => setOpen(!isOpen)} size="icon">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={Logo}
              alt="Logo"
              width={32}
              height={32}
              className="dark:invert"
            />
            <p className="whitespace-nowrap font-bold text-lg">Threadly</p>
          </Link>
        </div>

        {/* Main navigation - desktop */}
        <div className="hidden flex-row items-center justify-center flex-1 lg:flex">
          <NavigationMenu>
            <NavigationMenuList className="flex flex-row justify-center gap-6">
              {/* Simple nav items */}
              {simpleNavItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  <NavigationMenuLink asChild>
                    <Button variant="ghost" asChild className="uppercase font-semibold hover:bg-transparent hover:text-primary hover:border-black hover:border">
                      <Link href={item.href}>{item.title}</Link>
                    </Button>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
              
              {/* Category items with dropdowns */}
              {categoryMenuItems.map((category) => (
                <NavigationMenuItem key={category.title}>
                  <NavigationMenuTrigger className="uppercase font-semibold hover:bg-transparent hover:text-primary hover:border-black hover:border">
                    {category.title}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[400px] p-4">
                      <div className="grid grid-cols-2 gap-3">
                        {category.items.map((item) => (
                          <NavigationMenuLink key={item.title} asChild>
                            <Link 
                              href={item.href}
                              className="block select-none rounded-md p-2 hover:bg-transparent hover:border-black hover:border hover:text-primary"
                            >
                              {item.title}
                            </Link>
                          </NavigationMenuLink>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <NavigationMenuLink asChild>
                          <Link 
                            href={category.href}
                            className="flex items-center gap-1 text-sm font-medium"
                          >
                            View all {getCategoryTitle(category.title)}
                            <MoveRight className="h-3 w-3" />
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Search and icons */}
        <div className="flex items-center justify-end gap-2 ml-auto">
          {/* Search */}
          <div className="relative hidden md:flex items-center w-64">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <Input 
              placeholder={dictionary.web.header.search || 'Search'} 
              className="pl-9 h-9 rounded-full" 
            />
          </div>

          {/* Language switcher */}
          <div className="hidden md:flex">
            <LanguageSwitcher />
          </div>

          {/* Recently viewed */}
          <Button variant="ghost" size="icon" className="hidden md:flex hover:border-black hover:border hover:bg-transparent" title={dictionary.web.header.recentlyViewed || 'Recently Viewed'}>
            <Clock className="h-5 w-5" />
          </Button>

          {/* Wishlist */}
          <Button variant="ghost" size="icon" className="hidden md:flex hover:border-black hover:border hover:bg-transparent" title={dictionary.web.header.wishlist || 'Wishlist'}>
            <Heart className="h-5 w-5" />
          </Button>

          {/* Account - using NavigationMenu for hover */}
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className="p-1 h-9 w-9 rounded-full hover:bg-transparent hover:border-black hover:border">
                  <User className="h-5 w-5" />
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[200px] p-2">
                    <NavigationMenuLink asChild>
                      <Link 
                        href={`${getAppUrl()}/sign-in`}
                        className="block select-none rounded-md p-2 hover:bg-transparent hover:border-black hover:border hover:text-primary"
                      >
                        {dictionary.web.header.signIn || 'Sign In'}
                      </Link>
                    </NavigationMenuLink>
                    <NavigationMenuLink asChild>
                      <Link 
                        href={`${getAppUrl()}/sign-up`}
                        className="block select-none rounded-md p-2 hover:bg-transparent hover:border-black hover:border hover:text-primary"
                      >
                        {dictionary.web.header.signUp || 'Sign Up'}
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Cart */}
          <Button variant="ghost" size="icon" className="hover:border-black hover:border hover:bg-transparent" title={dictionary.web.header.cart || 'Cart'}>
            <ShoppingCart className="h-5 w-5" />
          </Button>
          
          {/* Theme toggle */}
          <ModeToggle />
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="container absolute top-20 left-0 flex w-full flex-col gap-4 border-t bg-background py-4 shadow-lg z-50">
            {/* Mobile search */}
            <div className="relative px-4">
              <div className="absolute left-7 top-1/2 transform -translate-y-1/2">
                <Search className="h-4 w-4 text-muted-foreground" />
              </div>
              <Input 
                placeholder={dictionary.web.header.search || 'Search'} 
                className="pl-9 h-9 rounded-full"
              />
            </div>
            
            {/* Mobile nav links */}
            <div className="flex flex-col px-4 gap-1">
              {/* Simple navigation items */}
              {simpleNavItems.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex items-center justify-between py-2 border-b border-gray-100"
                  onClick={() => setOpen(false)}
                >
                  <span className="text-base uppercase">{item.title}</span>
                  <MoveRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              ))}
              
              {/* Category items with submenus */}
              {categoryMenuItems.map((category) => (
                <div key={category.title} className="border-b border-gray-100">
                  <button
                    className="flex items-center justify-between py-2 w-full"
                    onClick={() => toggleSubmenu(category.title)}
                  >
                    <span className="text-base uppercase">{category.title}</span>
                    <ChevronDownIcon className={`h-4 w-4 text-muted-foreground transition-transform ${openSubmenus[category.title] ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {openSubmenus[category.title] && (
                    <div className="ml-4 mb-2">
                      {category.items.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-center py-1.5 text-sm"
                          onClick={() => setOpen(false)}
                        >
                          {item.title}
                        </Link>
                      ))}
                      <Link
                        href={category.href}
                        className="flex items-center gap-1 py-2 text-sm font-medium text-primary"
                        onClick={() => setOpen(false)}
                      >
                        View all {getCategoryTitle(category.title)}
                        <MoveRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {/* Mobile account links */}
            <div className="px-4 pt-2">
              <p className="font-semibold text-sm mb-2">{dictionary.web.header.account || 'Account'}</p>
              <div className="flex flex-col gap-2">
                <Link 
                  href={`${getAppUrl()}/sign-in`}
                  className="text-sm"
                  onClick={() => setOpen(false)}
                >
                  {dictionary.web.header.signIn || 'Sign In'}
                </Link>
                <Link 
                  href={`${getAppUrl()}/sign-up`}
                  className="text-sm"
                  onClick={() => setOpen(false)}
                >
                  {dictionary.web.header.signUp || 'Sign Up'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
