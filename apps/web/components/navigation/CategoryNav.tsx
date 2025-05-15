import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import Link from 'next/link';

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
  return (
    <NavigationMenu>
      <NavigationMenuList className="flex-wrap justify-start">
        {categories.map((category) => (
          <NavigationMenuItem key={category.name}>
            <NavigationMenuTrigger>{category.name}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                <li className="row-span-3">
                  <NavigationMenuLink asChild>
                    <Link
                      href={category.href}
                      className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                    >
                      <div className="mt-4 mb-2 font-medium text-lg">
                        {category.name}
                      </div>
                      <p className="text-muted-foreground text-sm leading-tight">
                        Browse all {category.name.toLowerCase()}
                      </p>
                    </Link>
                  </NavigationMenuLink>
                </li>
                {category.subcategories.map((item) => (
                  <li key={item.name}>
                    <NavigationMenuLink asChild>
                      <Link
                        href={item.href}
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                      >
                        <div className="font-medium text-sm leading-none">
                          {item.name}
                        </div>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
