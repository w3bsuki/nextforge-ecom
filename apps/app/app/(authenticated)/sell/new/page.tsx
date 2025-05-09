import { auth } from '@repo/auth/server';
import { notFound } from 'next/navigation';
import { Header } from '../../../components/header';
import { Button } from '@repo/design-system/components/ui/button';
import { Card, CardContent } from '@repo/design-system/components/ui/card';
import { Input } from '@repo/design-system/components/ui/input';
import { Textarea } from '@repo/design-system/components/ui/textarea';
import { 
  Label 
} from '@repo/design-system/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@repo/design-system/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@repo/design-system/components/ui/tabs';
import { Switch } from '@repo/design-system/components/ui/switch';
import { Separator } from '@repo/design-system/components/ui/separator';
import { 
  Image as ImageIcon, 
  Camera, 
  Upload, 
  Tag, 
  Truck, 
  DollarSign, 
  Info,
  Users,
  MapPin,
  Save,
  ArrowRight
} from 'lucide-react';

export default async function NewListingPage() {
  const { userId } = await auth();

  if (!userId) {
    notFound();
  }

  // Categories for the select dropdown
  const categories = [
    { value: 'womens-clothing', label: "Women's Clothing" },
    { value: 'mens-clothing', label: "Men's Clothing" },
    { value: 'kids-clothing', label: "Kids' Clothing" },
    { value: 'shoes', label: 'Shoes' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'jewelry', label: 'Jewelry' },
    { value: 'bags', label: 'Bags & Purses' },
  ];

  // Condition options
  const conditions = [
    { value: 'new-with-tags', label: 'New with tags' },
    { value: 'new-without-tags', label: 'New without tags' },
    { value: 'like-new', label: 'Like new' },
    { value: 'gently-used', label: 'Gently used' },
    { value: 'well-worn', label: 'Well worn' },
    { value: 'vintage', label: 'Vintage' },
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

  // Brand options
  const brands = [
    { value: 'nike', label: 'Nike' },
    { value: 'adidas', label: 'Adidas' },
    { value: 'zara', label: 'Zara' },
    { value: 'h-and-m', label: 'H&M' },
    { value: 'levis', label: "Levi's" },
    { value: 'calvin-klein', label: 'Calvin Klein' },
    { value: 'other', label: 'Other (specify)' },
  ];

  return (
    <>
      <Header pages={['Sell']} page="List a New Item">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 px-2 text-xs">
            <Save className="h-4 w-4 mr-1" /> Save Draft
          </Button>
        </div>
      </Header>
      
      <div className="p-4 md:p-6 max-w-2xl mx-auto">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="photos">Photos</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
          </TabsList>
          
          <TabsContent value="details" className="space-y-6">
            <Card>
              <CardContent className="p-4 md:p-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title <span className="text-red-500">*</span></Label>
                  <Input 
                    id="title" 
                    placeholder="e.g., Vintage Levi's Denim Jacket - Medium"
                    className="text-base md:text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Be descriptive. Include brand, size, color, and condition in the title.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="category">Category <span className="text-red-500">*</span></Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="condition">Condition <span className="text-red-500">*</span></Label>
                    <Select>
                      <SelectTrigger>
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
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="size">Size <span className="text-red-500">*</span></Label>
                    <Select>
                      <SelectTrigger>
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
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select brand" />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((brand) => (
                        <SelectItem key={brand.value} value={brand.value}>
                          {brand.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Input id="color" placeholder="e.g., Blue, Black, Red" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description <span className="text-red-500">*</span></Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe your item in detail. Include information about materials, fit, any flaws, measurements, etc."
                    className="min-h-[150px]"
                  />
                  <p className="text-xs text-muted-foreground">
                    Min. 50 characters. Be honest about any flaws or wear.
                  </p>
                </div>
                
                <div className="space-y-2">
                  <Label>Tags (helps buyers find your item)</Label>
                  <Input placeholder="e.g., vintage, denim, streetwear (separate with commas)" />
                  <p className="text-xs text-muted-foreground">
                    Add up to 10 relevant tags
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-end">
              <Button className="w-full sm:w-auto">
                Continue to Photos <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="photos" className="space-y-6">
            <Card>
              <CardContent className="p-4 md:p-6 space-y-4">
                <div className="text-center space-y-2 mb-4">
                  <h3 className="font-medium">Add Photos</h3>
                  <p className="text-sm text-muted-foreground">
                    Add up to 8 photos. First photo will be your main image.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <div 
                      key={index} 
                      className={`relative aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors ${
                        index === 0 ? 'border-primary/70 bg-primary/5' : 'border-border'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <ImageIcon className={`h-6 w-6 ${index === 0 ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="text-xs text-muted-foreground">
                          {index === 0 ? 'Main Photo' : 'Add Photo'}
                        </span>
                      </div>
                      
                      <input 
                        type="file" 
                        className="absolute inset-0 opacity-0 cursor-pointer" 
                        accept="image/*" 
                        aria-label={`Upload ${index === 0 ? 'main' : ''} photo`}
                      />
                    </div>
                  ))}
                </div>
                
                <div className="space-y-2 mt-4">
                  <h4 className="text-sm font-medium">Photo Tips:</h4>
                  <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                    <li>Use natural lighting and a clean background</li>
                    <li>Show the item from multiple angles</li>
                    <li>Include close-ups of any details or flaws</li>
                    <li>Photos should be at least 500x500 pixels</li>
                    <li>Include photos of tags/labels for authenticity</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-between">
              <Button variant="outline">
                Back to Details
              </Button>
              <Button>
                Continue to Pricing <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="pricing" className="space-y-6">
            <Card>
              <CardContent className="p-4 md:p-6 space-y-5">
                <div className="space-y-3">
                  <Label htmlFor="price" className="text-base">Price <span className="text-red-500">*</span></Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="price" 
                      type="number" 
                      placeholder="0.00" 
                      step="0.01" 
                      min="0" 
                      className="pl-9 text-lg font-bold"
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform fee (10%)</span>
                    <span>-$0.00</span>
                  </div>
                  <div className="flex justify-between text-sm font-medium">
                    <span>You'll receive</span>
                    <span>$0.00</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <Label className="text-base">Shipping</Label>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Standard Shipping</p>
                          <p className="text-xs text-muted-foreground">Buyer pays shipping cost</p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Free Shipping</p>
                          <p className="text-xs text-muted-foreground">You pay shipping cost</p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="package-weight">Package Weight (approx.)</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select weight" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-1lb">Under 1lb (0.5kg)</SelectItem>
                          <SelectItem value="1-2lbs">1-2lbs (0.5-1kg)</SelectItem>
                          <SelectItem value="2-5lbs">2-5lbs (1-2.3kg)</SelectItem>
                          <SelectItem value="5-10lbs">5-10lbs (2.3-4.5kg)</SelectItem>
                          <SelectItem value="over-10lbs">Over 10lbs (4.5kg+)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <Label className="text-base">Additional Options</Label>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Accept Offers</p>
                          <p className="text-xs text-muted-foreground">Allow buyers to make offers</p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Local Pickup</p>
                          <p className="text-xs text-muted-foreground">Allow buyers to pick up in person</p>
                        </div>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="space-y-4">
              <div className="flex items-center rounded-lg bg-muted/30 p-3">
                <Info className="h-5 w-5 text-muted-foreground mr-3 flex-shrink-0" />
                <p className="text-sm text-muted-foreground">
                  By clicking "List Item", you agree to our <a href="#" className="text-primary hover:underline">Terms of Service</a> and confirm this item complies with our <a href="#" className="text-primary hover:underline">Prohibited Items Policy</a>.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-between">
                <Button variant="outline" className="order-2 sm:order-1">
                  Save as Draft
                </Button>
                <Button className="order-1 sm:order-2" size="lg">
                  List Item
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
} 