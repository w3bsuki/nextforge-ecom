'use client';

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
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur ${
        isScrolled ? 'shadow-sm' : ''
      }`}
    >
      <div className="container mx-auto flex h-16 items-center px-4">
        <div className="mr-4 flex items-center md:hidden">
          <button
            type="button"
            className="mr-2 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? 'X' : '☰'}
          </button>
        </div>

        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">NEXT FORGE</span>
          </Link>
          <nav className="flex space-x-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-medium text-sm transition-colors hover:text-gray-900 ${
                  pathname === item.href
                    ? 'font-medium text-black'
                    : 'text-gray-600'
                }`}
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
              className="w-full rounded-md border border-gray-300 px-3 py-2 md:w-[200px] lg:w-[300px]"
            />
          </div>
          <nav className="flex items-center space-x-2">
            <Link
              href="/sign-in"
              className="rounded-md px-3 py-2 font-medium text-gray-700 text-sm hover:bg-gray-100"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className="rounded-md bg-black px-3 py-2 font-medium text-sm text-white hover:bg-gray-800"
            >
              Sign Up
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="border-t px-5 pt-4 pb-3">
            <nav className="flex flex-col space-y-4">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`font-medium text-sm transition-colors hover:text-gray-900 ${
                    pathname === item.href
                      ? 'font-medium text-black'
                      : 'text-gray-600'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
