import { auth } from '@repo/auth/server';
import { database } from '@repo/database';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '../components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@repo/design-system/components/ui/card';
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from '@repo/design-system/components/ui/pagination';
import { Input } from '@repo/design-system/components/ui/input';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from '@repo/design-system/components/ui/dropdown-menu';
import { Badge } from '@repo/design-system/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/design-system/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/design-system/components/ui/select';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Pencil, 
  Trash2, 
  Tag, 
  ShoppingBag, 
  Eye, 
  Download,
  Users,
  TrendingUp,
  DollarSign,
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  ClipboardList,
  CheckCircle
} from 'lucide-react';

// This is a temporary solution. In a real app, we'd fetch from the database
const mockProducts = [
  {
    id: '1',
    name: 'Vintage Denim Jacket',
    price: 79.99,
    condition: 'GENTLY_USED',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?q=80&w=800&auto=format&fit=crop',
    category: 'Men\'s Clothing',
    seller: 'VintageLover',
    status: 'active',
    stock: 1,
    sales: 0,
    createdAt: new Date('2023-05-15').toISOString()
  },
  {
    id: '2',
    name: 'White Summer Dress',
    price: 45.00,
    condition: 'LIKE_NEW',
    image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800&auto=format&fit=crop',
    category: 'Women\'s Clothing',
    seller: 'FashionGal',
    status: 'active',
    stock: 2,
    sales: 3,
    createdAt: new Date('2023-06-20').toISOString()
  },
  {
    id: '3',
    name: 'Nike Air Max Sneakers',
    price: 120.00,
    condition: 'NEW_WITH_TAGS',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop',
    category: 'Shoes',
    seller: 'SneakerHead',
    status: 'active',
    stock: 3,
    sales: 7,
    createdAt: new Date('2023-07-05').toISOString()
  },
  {
    id: '4',
    name: 'Wool Winter Coat',
    price: 135.50,
    condition: 'GENTLY_USED',
    image: 'https://images.unsplash.com/photo-1576831438132-7b74c94396cc?w=800&auto=format&fit=crop',
    category: 'Women\'s Clothing',
    seller: 'WinterStyle',
    status: 'draft',
    stock: 1,
    sales: 0,
    createdAt: new Date('2023-08-12').toISOString()
  },
  {
    id: '5',
    name: 'Linen Button-up Shirt',
    price: 38.99,
    condition: 'LIKE_NEW',
    image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=800&auto=format&fit=crop',
    category: 'Men\'s Clothing',
    seller: 'MinimalistMan',
    status: 'active',
    stock: 5,
    sales: 2,
    createdAt: new Date('2023-09-01').toISOString()
  },
  {
    id: '6',
    name: 'Vintage Band T-Shirt',
    price: 25.00,
    condition: 'VINTAGE',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&auto=format&fit=crop',
    category: 'Men\'s Clothing',
    seller: 'RockFashion',
    status: 'active',
    stock: 1,
    sales: 4,
    createdAt: new Date('2023-09-15').toISOString()
  }
];

// Helper function to format condition for display
const formatCondition = (condition: string) => {
  return condition.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
};

// Mock dashboard metrics
const dashboardMetrics = [
  {
    title: 'Total Products',
    value: '356',
    change: '+12% from last month',
    trend: 'up',
    icon: ShoppingBag,
  },
  {
    title: 'Active Sellers',
    value: '87',
    change: '+5% from last month',
    trend: 'up',
    icon: Users,
  },
  {
    title: 'Monthly Revenue',
    value: '$8,250.45',
    change: '+18% from last month',
    trend: 'up',
    icon: DollarSign,
  },
  {
    title: 'Pending Reviews',
    value: '14',
    change: '-3 from yesterday',
    trend: 'down',
    icon: AlertCircle,
  },
];

export default async function AdminPage() {
  const { userId } = await auth();

  if (!userId) {
    notFound();
  }

  // In a real app, we'd fetch products from the database
  // const products = await database.product.findMany({
  //   include: {
  //     category: true,
  //     seller: true,
  //   },
  //   orderBy: {
  //     createdAt: 'desc',
  //   },
  // });

  return (
    <>
      <Header pages={['Admin']} page="Dashboard">
        <div className="ml-auto flex items-center gap-2 px-4">
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button asChild>
            <Link href="/admin/products/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Product
            </Link>
          </Button>
        </div>
      </Header>

      <div className="flex flex-col gap-4 p-4 md:p-6">
        {/* Dashboard Overview */}
        <section className="mb-2">
          <h2 className="text-xl font-semibold mb-4">Store Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardMetrics.map((metric) => (
              <Card key={metric.title}>
                <CardContent className="p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.title}</p>
                    <h3 className="text-2xl font-bold mt-1">{metric.value}</h3>
                    <p className={`text-xs mt-1 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                      {metric.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-full ${metric.trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <metric.icon className={`h-5 w-5 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="mb-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Product Management</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" />
                Refresh
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ClipboardList className="mr-2 h-4 w-4" />
                    Bulk Actions
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Activate Selected
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <AlertCircle className="mr-2 h-4 w-4" />
                    Mark as Draft
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Selected
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </section>

        {/* Search and filters */}
        <div className="flex flex-col md:flex-row gap-4 bg-muted/20 p-4 rounded-lg">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search products by name, category, or seller..." 
              className="pl-10 w-full" 
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="mens">Men's Clothing</SelectItem>
                <SelectItem value="womens">Women's Clothing</SelectItem>
                <SelectItem value="kids">Kids' Clothing</SelectItem>
                <SelectItem value="shoes">Shoes</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="sales">Best Selling</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              More Filters
            </Button>
          </div>
        </div>
        
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All Products (6)</TabsTrigger>
            <TabsTrigger value="active">Active (5)</TabsTrigger>
            <TabsTrigger value="draft">Draft (1)</TabsTrigger>
            <TabsTrigger value="archived">Archived (0)</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all">
            {/* Products grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockProducts.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="relative aspect-square">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {product.status === 'draft' && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Badge className="bg-yellow-500 hover:bg-yellow-600">Draft</Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">{product.category}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/products/${product.id}/edit`} className="flex items-center">
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/product/${product.id}`} className="flex items-center">
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Link>
                          </DropdownMenuItem>
                          {product.status === 'draft' ? (
                            <DropdownMenuItem className="flex items-center">
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Publish
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem className="flex items-center">
                              <AlertCircle className="mr-2 h-4 w-4" />
                              Mark as Draft
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive flex items-center">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {formatCondition(product.condition)}
                      </Badge>
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                      <span>Stock: {product.stock}</span>
                      <span>Sales: {product.sales}</span>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 p-4 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {product.seller}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="active">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockProducts.filter(p => p.status === 'active').map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="relative aspect-square">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">{product.category}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/products/${product.id}/edit`} className="flex items-center">
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/product/${product.id}`} className="flex items-center">
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive flex items-center">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {formatCondition(product.condition)}
                      </Badge>
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 p-4 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {product.seller}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="draft">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockProducts.filter(p => p.status === 'draft').map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <div className="relative aspect-square">
                    <Image 
                      src={product.image} 
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{product.name}</h3>
                        <p className="text-muted-foreground text-sm">{product.category}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/products/${product.id}/edit`} className="flex items-center">
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/product/${product.id}`} className="flex items-center">
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive flex items-center">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {formatCondition(product.condition)}
                      </Badge>
                      <p className="font-bold">${product.price.toFixed(2)}</p>
                    </div>
                  </CardContent>
                  <CardFooter className="bg-muted/20 p-4 flex justify-between items-center text-sm">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {product.seller}
                      </span>
                    </div>
                    <div className="text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="archived">
            <div className="p-8 text-center">
              <p className="text-muted-foreground">No archived products found.</p>
            </div>
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        <Pagination className="mt-4">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </>
  );
} 