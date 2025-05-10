'use client';

import type { ProductCardProps } from '@/components/product-card';
import { ProductGrid } from '@/components/product-grid';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@repo/design-system/components/ui/accordion';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Button } from '@repo/design-system/components/ui/button';
import { Checkbox } from '@repo/design-system/components/ui/checkbox';
import { Input } from '@repo/design-system/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/design-system/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@repo/design-system/components/ui/sheet';
import { Slider } from '@repo/design-system/components/ui/slider';
import { FilterIcon, GridIcon, MenuIcon, SearchIcon, X } from 'lucide-react';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

// Sample product data - Same as featured products
const mockProducts: ProductCardProps[] = [
  {
    id: '1',
    name: 'Vintage Denim Jacket with Embroidered Patches',
    price: 129.99,
    image:
      'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=2787&auto=format&fit=crop',
    sellerName: 'Vintage Vault',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 128,
    isNew: true,
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Premium Cotton T-Shirt - Sustainable Collection',
    price: 39.99,
    originalPrice: 49.99,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=2880&auto=format&fit=crop',
    sellerName: 'EcoThreads',
    sellerAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 213,
    isSale: true,
  },
  {
    id: '3',
    name: 'Designer Leather Crossbody Bag',
    price: 199.99,
    image:
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=2874&auto=format&fit=crop',
    sellerName: 'LuxeFinds',
    sellerAvatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1287&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 84,
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Handcrafted Gold Minimalist Earrings',
    price: 54.99,
    originalPrice: 74.99,
    image:
      'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=2070&auto=format&fit=crop',
    sellerName: 'Artisan Jewelry',
    sellerAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 156,
    isSale: true,
  },
  {
    id: '5',
    name: 'Limited Edition Sneakers - Urban Series',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2787&auto=format&fit=crop',
    sellerName: 'StreetKicks',
    sellerAvatar:
      'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=1374&auto=format&fit=crop',
    rating: 4.5,
    reviewCount: 92,
    isNew: true,
  },
  {
    id: '6',
    name: 'Vintage Polaroid Camera - Fully Restored',
    price: 299.99,
    image:
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=2070&auto=format&fit=crop',
    sellerName: 'RetroTech',
    sellerAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 47,
    isFeatured: true,
  },
  {
    id: '7',
    name: 'Linen Summer Dress with Embroidery',
    price: 85.99,
    originalPrice: 112.99,
    image:
      'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=2034&auto=format&fit=crop',
    sellerName: 'BohoChic',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 109,
    isSale: true,
  },
  {
    id: '8',
    name: 'Merino Wool Scarf - Handwoven',
    price: 49.99,
    image:
      'https://images.unsplash.com/photo-1520903304654-28bd128e4edd?q=80&w=2788&auto=format&fit=crop',
    sellerName: 'Artisan Crafts',
    sellerAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
    rating: 4.8,
    reviewCount: 73,
    isNew: true,
  },
  {
    id: '9',
    name: 'Vintage High-Waisted Denim Jeans',
    price: 89.99,
    image:
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1287&auto=format&fit=crop',
    sellerName: 'RetroFits',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 128,
    isNew: false,
  },
  {
    id: '10',
    name: 'Handmade Leather Wallet - Minimalist',
    price: 59.99,
    originalPrice: 79.99,
    image:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=2787&auto=format&fit=crop',
    sellerName: 'LeatherCraft',
    sellerAvatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1374&auto=format&fit=crop',
    rating: 4.9,
    reviewCount: 85,
    isSale: true,
  },
  {
    id: '11',
    name: 'Cashmere Sweater - Classic Fit',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=1287&auto=format&fit=crop',
    sellerName: 'LuxuryThreads',
    sellerAvatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1528&auto=format&fit=crop',
    rating: 4.7,
    reviewCount: 93,
    isNew: false,
  },
  {
    id: '12',
    name: 'Silk Headscarf - Floral Print',
    price: 39.99,
    originalPrice: 49.99,
    image:
      'https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?q=80&w=1287&auto=format&fit=crop',
    sellerName: 'SilkRoad',
    sellerAvatar:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1522&auto=format&fit=crop',
    rating: 4.6,
    reviewCount: 76,
    isSale: true,
  },
];

// Categories for filters
const categories = [
  { id: 'womens', name: "Women's Clothing" },
  { id: 'mens', name: "Men's Clothing" },
  { id: 'kids', name: "Kids' Clothing" },
  { id: 'accessories', name: 'Accessories' },
  { id: 'jewelry', name: 'Jewelry' },
  { id: 'vintage', name: 'Vintage' },
];

// Conditions
const conditions = [
  { id: 'new-with-tags', name: 'New with tags' },
  { id: 'new-without-tags', name: 'New without tags' },
  { id: 'like-new', name: 'Like new' },
  { id: 'gently-used', name: 'Gently used' },
  { id: 'well-worn', name: 'Well worn' },
  { id: 'vintage', name: 'Vintage' },
];

export default function ShopPage() {
  const { locale } = useParams() || { locale: 'en' };
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortOption, setSortOption] = useState<string>('featured');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const [filteredProducts, setFilteredProducts] = useState<ProductCardProps[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);

  // Apply filters and search
  useEffect(() => {
    setIsLoading(true);

    // Simulate API fetch delay
    const timer = setTimeout(() => {
      // In a real app, this would be handled by the backend
      let filtered = [...mockProducts];

      // Apply search filter
      if (searchTerm) {
        filtered = filtered.filter(
          (product) =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.sellerName.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      // Track active filters for UI display
      const newActiveFilters: string[] = [];

      // Apply category filters
      if (selectedCategories.length > 0) {
        // In a real app, products would have category IDs to filter by
        // This is just a mock implementation
        newActiveFilters.push(
          ...selectedCategories.map(
            (cat) => categories.find((c) => c.id === cat)?.name || ''
          )
        );
      }

      // Apply condition filters
      if (selectedConditions.length > 0) {
        // In a real app, products would have condition properties to filter by
        newActiveFilters.push(
          ...selectedConditions.map(
            (cond) => conditions.find((c) => c.id === cond)?.name || ''
          )
        );
      }

      // Apply price range filter
      if (priceRange[0] > 0 || priceRange[1] < 500) {
        filtered = filtered.filter(
          (product) =>
            product.price >= priceRange[0] && product.price <= priceRange[1]
        );
        newActiveFilters.push(`Price: $${priceRange[0]} - $${priceRange[1]}`);
      }

      // Apply sorting
      if (sortOption === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortOption === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortOption === 'newest') {
        // In a real app, would sort by date
        filtered.sort((a, b) => (a.isNew ? -1 : 1) - (b.isNew ? -1 : 1));
      } else if (sortOption === 'rating') {
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      }
      // If sortOption is 'featured', no special sorting is applied

      setActiveFilters(newActiveFilters.filter(Boolean));
      setFilteredProducts(filtered);
      setIsLoading(false);
    }, 500); // Simulate loading delay

    return () => clearTimeout(timer);
  }, [
    searchTerm,
    selectedCategories,
    selectedConditions,
    priceRange,
    sortOption,
  ]);

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  const toggleCondition = (conditionId: string) => {
    setSelectedConditions((prev) => {
      if (prev.includes(conditionId)) {
        return prev.filter((id) => id !== conditionId);
      } else {
        return [...prev, conditionId];
      }
    });
  };

  const removeFilter = (filter: string) => {
    // Find and remove the filter
    // This is a simplified implementation
    const categoryMatch = categories.find((c) => c.name === filter);
    if (categoryMatch) {
      setSelectedCategories((prev) =>
        prev.filter((id) => id !== categoryMatch.id)
      );
      return;
    }

    const conditionMatch = conditions.find((c) => c.name === filter);
    if (conditionMatch) {
      setSelectedConditions((prev) =>
        prev.filter((id) => id !== conditionMatch.id)
      );
      return;
    }

    if (filter.startsWith('Price:')) {
      setPriceRange([0, 500]);
    }
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategories([]);
    setSelectedConditions([]);
    setPriceRange([0, 500]);
    setSortOption('featured');
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-6">
      <h1 className="mb-8 font-bold text-3xl">Shop Products</h1>
      {/* Search and filter header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row">
        <div className="relative flex md:flex-row">
          <SearchIcon className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 transform text-muted-foreground" />
          <Input
            className="pl-10"
            placeholder="Search for products, brands, or sellers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <FilterIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Filters</span>
                {activeFilters.length > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFilters.length}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:w-[400px]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>
                  Refine your search with these filters
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-6 py-6">
                <Accordion type="single" collapsible>
                  {/* Categories */}
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Categories</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        {categories.map((category) => (
                          <div
                            key={category.id}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={category.id}
                              checked={selectedCategories.includes(category.id)}
                              onCheckedChange={() =>
                                toggleCategory(category.id)
                              }
                            />
                            <label
                              htmlFor={category.id}
                              className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {category.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Condition */}
                  <AccordionItem value="item-2">
                    <AccordionTrigger>Condition</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-2 pt-2">
                        {conditions.map((condition) => (
                          <div
                            key={condition.id}
                            className="flex items-center space-x-2"
                          >
                            <Checkbox
                              id={condition.id}
                              checked={selectedConditions.includes(
                                condition.id
                              )}
                              onCheckedChange={() =>
                                toggleCondition(condition.id)
                              }
                            />
                            <label
                              htmlFor={condition.id}
                              className="font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {condition.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  {/* Price Range */}
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Price Range</AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-6 pt-2">
                        <Slider
                          defaultValue={[0, 500]}
                          min={0}
                          max={500}
                          step={10}
                          value={priceRange}
                          onValueChange={(value) =>
                            setPriceRange(value as [number, number])
                          }
                        />
                        <div className="flex items-center justify-between">
                          <div className="w-24 rounded-md border px-2 py-1">
                            ${priceRange[0]}
                          </div>
                          <div className="text-muted-foreground">to</div>
                          <div className="w-24 rounded-md border px-2 py-1">
                            ${priceRange[1]}
                          </div>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <SheetFooter>
                <Button variant="outline" onClick={clearAllFilters}>
                  Reset All
                </Button>
                <Button>Apply Filters</Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>

          <Select value={sortOption} onValueChange={setSortOption}>
            <SelectTrigger className="w-auto min-w-[140px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Rating</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex rounded-md border">
            <Button
              variant="ghost"
              size="icon"
              className={viewType === 'grid' ? 'bg-muted' : ''}
              onClick={() => setViewType('grid')}
            >
              <GridIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={viewType === 'list' ? 'bg-muted' : ''}
              onClick={() => setViewType('list')}
            >
              <MenuIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Active filters */}
      {activeFilters.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {activeFilters.map((filter) => (
            <Badge key={filter} variant="secondary" className="px-3 py-1">
              {filter}
              <Button
                variant="ghost"
                size="icon"
                className="ml-1 h-4 w-4 p-0"
                onClick={() => removeFilter(filter)}
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            onClick={clearAllFilters}
          >
            Clear All
          </Button>
        </div>
      )}

      {/* Product grid */}
      <ProductGrid
        products={filteredProducts}
        isLoading={isLoading}
        columns={viewType === 'grid' ? 4 : 2}
      />
    </div>
  );
}
