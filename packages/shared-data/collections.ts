// Collection interface that works for both platforms
export interface Collection {
  id: string;
  title: string;
  description: string;
  href: string;
}

// Featured collections data
export const collections: Collection[] = [
  {
    id: 'womens',
    title: 'WOMEN',
    description: "Discover the latest trends in women's fashion",
    href: '/women',
  },
  {
    id: 'mens',
    title: 'MEN',
    description: "Elevate your style with our men's collection",
    href: '/men',
  },
  {
    id: 'kids',
    title: 'KIDS',
    description: 'Stylish and comfortable clothing for the little ones',
    href: '/kids',
  },
  {
    id: 'accessories',
    title: 'ACCESSORIES',
    description: 'Complete your look with our stylish accessories',
    href: '/accessories',
  },
];
