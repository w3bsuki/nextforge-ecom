'use client';

import { useState } from 'react';

const categories = [
  {
    name: 'Clothing',
    href: '/category/clothing',
    subcategories: [
      { name: 'T-Shirts', href: '/category/clothing/t-shirts' },
      { name: 'Shirts', href: '/category/clothing/shirts' },
      { name: 'Sweaters', href: '/category/clothing/sweaters' },
      { name: 'Jeans', href: '/category/clothing/jeans' },
      { name: 'Pants', href: '/category/clothing/pants' },
      { name: 'Dresses', href: '/category/clothing/dresses' },
      { name: 'Skirts', href: '/category/clothing/skirts' },
    ],
  },
  {
    name: 'Outerwear',
    href: '/category/outerwear',
    subcategories: [
      { name: 'Jackets', href: '/category/outerwear/jackets' },
      { name: 'Coats', href: '/category/outerwear/coats' },
      { name: 'Blazers', href: '/category/outerwear/blazers' },
    ],
  },
  {
    name: 'Shoes',
    href: '/category/shoes',
    subcategories: [
      { name: 'Sneakers', href: '/category/shoes/sneakers' },
      { name: 'Boots', href: '/category/shoes/boots' },
      { name: 'Heels', href: '/category/shoes/heels' },
      { name: 'Flats', href: '/category/shoes/flats' },
    ],
  },
  {
    name: 'Accessories',
    href: '/category/accessories',
    subcategories: [
      { name: 'Bags', href: '/category/accessories/bags' },
      { name: 'Jewelry', href: '/category/accessories/jewelry' },
      { name: 'Belts', href: '/category/accessories/belts' },
      { name: 'Scarves', href: '/category/accessories/scarves' },
    ],
  },
  {
    name: 'Brands',
    href: '/brands',
    subcategories: [
      { name: 'Popular Brands', href: '/brands/popular' },
      { name: 'Luxury', href: '/brands/luxury' },
      { name: 'Streetwear', href: '/brands/streetwear' },
      { name: 'Vintage', href: '/brands/vintage' },
    ],
  },
];

export function CategoryNav() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const toggleCategory = (categoryName: string) => {
    if (openCategory === categoryName) {
      setOpenCategory(null);
    } else {
      setOpenCategory(categoryName);
    }
  };

  return (
    <nav className="relative">
      <ul className="flex flex-wrap justify-start">
        {categories.map((category) => (
          <li key={category.name} className="relative">
            <button
              onClick={() => toggleCategory(category.name)}
              className="px-4 py-2 font-medium text-sm"
            >
              {category.name}
            </button>

            {openCategory === category.name && (
              <div className="absolute left-0 z-10 mt-2 rounded-md bg-white p-4 shadow-lg">
                <ul className="grid w-[400px] gap-3 md:w-[500px] md:grid-cols-2">
                  <li className="row-span-3">
                    <a
                      href={category.href}
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gray-100 p-6 no-underline outline-none"
                    >
                      <div className="mt-4 mb-2 font-medium text-lg">
                        {category.name}
                      </div>
                      <p className="text-gray-500 text-sm leading-tight">
                        Browse all {category.name.toLowerCase()}
                      </p>
                    </a>
                  </li>
                  {category.subcategories.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100"
                      >
                        <div className="font-medium text-sm leading-none">
                          {item.name}
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
