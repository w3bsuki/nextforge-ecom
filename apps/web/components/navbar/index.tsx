'use client';
import { cn } from '@repo/design-system/lib/utils';
import { Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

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
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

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
        'sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60',
        isScrolled && 'shadow-sm'
      )}
    >
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 flex items-center md:hidden">
          <button
            type="button"
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-md font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
              'hover:bg-accent hover:text-accent-foreground'
            )}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {React.createElement(Menu, { className: 'h-5 w-5' })}
            <span className="sr-only">Toggle menu</span>
          </button>
          {isMenuOpen && (
            <div className="absolute top-16 left-0 w-full bg-white p-4 shadow-lg">
              <nav className="flex flex-col space-y-4">
                {mainNav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'font-medium text-sm transition-colors hover:text-gray-900',
                      pathname === item.href ? 'text-gray-900' : 'text-gray-500'
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
            </div>
          )}
        </div>

        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">NEXT FORGE</span>
          </Link>
          <nav className="flex items-center space-x-6">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'font-medium text-sm transition-colors hover:text-gray-900',
                  pathname === item.href ? 'text-gray-900' : 'text-gray-500'
                )}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-4">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <input
              type="search"
              placeholder="Search..."
              className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm md:w-[200px] lg:w-[300px]"
            />
          </div>
          <nav className="flex items-center space-x-2">
            <Link
              href="/sign-in"
              className={cn(
                'inline-flex h-10 items-center justify-center rounded-md px-4 py-2 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                'hover:bg-accent hover:text-accent-foreground'
              )}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className={cn(
                'inline-flex h-10 items-center justify-center rounded-md px-4 py-2 font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
                'bg-primary text-primary-foreground hover:bg-primary/90'
              )}
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
