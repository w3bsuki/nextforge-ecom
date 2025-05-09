'use client';

// import { auth } from '@repo/auth/server'; // No longer needed here
// import { notFound } from 'next/navigation'; // No longer needed here
import Link from 'next/link';
import { useActionState, useEffect } from 'react'; // Added useEffect
import { createProduct, type CreateProductState } from '../../../../actions/products/create';
// import { testNeonConnection } from '../../../../actions/products/testNeonConnection'; // Removed test action import
import { Header } from '../../../components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@repo/design-system/components/ui/card';
import { Input } from '@repo/design-system/components/ui/input';
import { Label } from '@repo/design-system/components/ui/label';
import { Textarea } from '@repo/design-system/components/ui/textarea';
import { useRouter } from 'next/navigation'; // Added for redirection
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/design-system/components/ui/select';
import { 
  ArrowLeft, 
  Save, 
  ImagePlus, 
  Trash2, 
  AlertCircle,
  CheckCircle
} from 'lucide-react';

// Dummy data for categories - in a real app, fetch this from the database
const dummyCategories = [
  { id: 'clxnew000000008l0g6c1h7ef', name: "Women's Clothing" },
  { id: 'clxnew000100008l0gh9i8jkl', name: "Men's Clothing" },
  { id: 'clxnew000200008l0gmnopqrs', name: "Kids' Clothing" },
  { id: 'clxnew000300008l0gtuvwxyz', name: 'Shoes' },
  { id: 'clxnew000400008l0g1234567', name: 'Accessories' },
];

export default function NewProductPage() {
  const router = useRouter();
  const initialState: CreateProductState = { message: null, errors: {}, success: false };
  const [state, formAction] = useActionState(createProduct, initialState);

  // Add effect to redirect on success
  useEffect(() => {
    if (state.success) {
      // Redirect to admin page after 2 seconds
      const timer = setTimeout(() => {
        router.push('/admin');
      }, 2000);
      
      return () => clearTimeout(timer);
    }
  }, [state.success, router]);

  // Condition options from Prisma Enum (ensure these match your schema.prisma)
  const conditions = [
    { value: 'NEW_WITH_TAGS', label: 'New with tags' },
    { value: 'NEW_WITHOUT_TAGS', label: 'New without tags' },
    { value: 'LIKE_NEW', label: 'Like new' },
    { value: 'GENTLY_USED', label: 'Gently used' },
    { value: 'WELL_WORN', label: 'Well worn' },
    { value: 'VINTAGE', label: 'Vintage' },
  ];

  // Size options
  const sizes = [
    { value: 'xxs', label: 'XXS' },
    { value: 'xs', label: 'XS' },
    { value: 's', label: 'S' },
    { value: 'm', label: 'M' },
    { value: 'l', label: 'L' },
    { value: 'xl', label: 'XL' },
    { value: 'xxl', label: 'XXL' },
    { value: 'xxxl', label: '3XL' },
    { value: 'one-size', label: 'One Size' },
  ];

  return (
    <>
      <Header pages={['Admin', 'Products']} page="Add New Product">
        <div className="ml-auto flex items-center gap-2 px-4">
          <Button variant="outline" asChild>
            <Link href="/admin">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button type="submit" form="product-form" disabled={state.success}>
            <Save className="mr-2 h-4 w-4" />
            Save Product
          </Button>
        </div>
      </Header>

      <div className="p-4 md:p-6">
        <Card>
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
          </CardHeader>
          <CardContent>
            {state.success && (
              <div className="flex items-center gap-2 rounded-md border border-green-500 bg-green-50 p-3 text-sm text-green-700 mb-4">
                <CheckCircle className="h-4 w-4" />
                <p>{state.message} Redirecting to products page...</p>
              </div>
            )}
            
            <form id="product-form" action={formAction} className="space-y-6">
              {state?.message && !state.success && (
                <div className="flex items-center gap-2 rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
                  <AlertCircle className="h-4 w-4" />
                  <p>{state.message}</p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name</Label>
                    <Input 
                      id="name" 
                      name="name"
                      placeholder="Enter product name" 
                      required 
                      aria-describedby="name-error"
                    />
                    {state.errors?.name && (
                      <p id="name-error" className="text-sm text-destructive">
                        {state.errors.name.join(', ')}
                      </p>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea 
                      id="description" 
                      name="description"
                      placeholder="Describe the product" 
                      rows={5} 
                      aria-describedby="description-error"
                    />
                     {state.errors?.description && (
                      <p id="description-error" className="text-sm text-destructive">
                        {state.errors.description.join(', ')}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Price</Label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm">$</div>
                        <Input 
                          id="price" 
                          name="price"
                          type="number" 
                          placeholder="0.00" 
                          step="0.01" 
                          min="0" 
                          className="pl-7" 
                          required 
                          aria-describedby="price-error"
                        />
                      </div>
                       {state.errors?.price && (
                        <p id="price-error" className="text-sm text-destructive">
                          {state.errors.price.join(', ')}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="brand">Brand</Label>
                      <Input 
                        id="brand" 
                        name="brand"
                        placeholder="Brand name" 
                        aria-describedby="brand-error"
                      />
                       {state.errors?.brand && (
                        <p id="brand-error" className="text-sm text-destructive">
                          {state.errors.brand.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select name="category" required>
                        <SelectTrigger id="category" aria-describedby="category-error">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {dummyCategories.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {state.errors?.categoryId && (
                        <p id="category-error" className="text-sm text-destructive">
                          {state.errors.categoryId.join(', ')}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="size">Size</Label>
                      <Select name="size">
                        <SelectTrigger id="size" aria-describedby="size-error">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          {sizes.map((size) => (
                            <SelectItem key={size.value} value={size.value}>
                              {size.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {state.errors?.size && (
                        <p id="size-error" className="text-sm text-destructive">
                          {state.errors.size.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="condition">Condition</Label>
                    <Select name="condition" required>
                      <SelectTrigger id="condition" aria-describedby="condition-error">
                        <SelectValue placeholder="Select condition" />
                      </SelectTrigger>
                      <SelectContent>
                        {conditions.map((condition) => (
                          <SelectItem key={condition.value} value={condition.value}>
                            {condition.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {state.errors?.condition && (
                        <p id="condition-error" className="text-sm text-destructive">
                          {state.errors.condition.join(', ')}
                        </p>
                      )}
                  </div>
                </div>

                <div>
                  <Label>Product Images (URLs)</Label>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="space-y-2 mt-2">
                      <Label htmlFor={`image-${i}`} className="text-xs text-muted-foreground">Image URL {i}</Label>
                      <Input 
                        id={`image-${i}`} 
                        name={`image-${i}`}
                        placeholder={`https://example.com/image${i}.jpg`} 
                        type="url"
                        aria-describedby={`image-${i}-error`}
                      />
                      {state.errors?.images && state.errors.images[i-1] && (
                         <p id={`image-${i}-error`} className="text-sm text-destructive">
                           {state.errors.images[i-1]}
                         </p>
                       )}
                    </div>
                  ))}
                   {state.errors?.images && typeof state.errors.images === 'string' && (
                     <p className="text-sm text-destructive">
                       {state.errors.images}
                     </p>
                   )}
                  <p className="text-xs text-muted-foreground mt-2">
                    Enter direct URLs for product images. Proper file uploads can be implemented later.
                  </p>
                </div>
              </div>
              {state.errors?.general && (
                <div className="flex items-center gap-2 rounded-md border border-destructive bg-destructive/10 p-3 text-sm text-destructive">
                    <AlertCircle className="h-4 w-4" />
                    <p>{state.errors.general.join(', ')}</p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
} 