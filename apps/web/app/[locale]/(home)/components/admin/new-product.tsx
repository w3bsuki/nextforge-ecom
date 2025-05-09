'use client';

import { useState } from 'react';
import { Button } from "@repo/design-system/components/ui/button";
import { Input } from "@repo/design-system/components/ui/input";
import { Textarea } from "@repo/design-system/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/design-system/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@repo/design-system/components/ui/card";
import type { Dictionary } from '@repo/internationalization';
import { createProduct } from '../../actions/products';
import type { Category } from '@repo/database';

// Condition options from the database enum
const conditions = [
  'NEW_WITH_TAGS',
  'NEW_WITHOUT_TAGS',
  'LIKE_NEW',
  'GENTLY_USED',
  'WELL_WORN',
  'VINTAGE'
];

type NewProductProps = {
  dictionary: Dictionary;
  categories: Category[];
};

export const NewProduct = ({ dictionary, categories }: NewProductProps) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [imageUrls, setImageUrls] = useState(['']);
  const [formKey, setFormKey] = useState(Date.now()); // Used to reset form on success

  const handleAddImage = () => {
    setImageUrls([...imageUrls, '']);
  };

  const handleImageChange = (index: number, value: string) => {
    const newImageUrls = [...imageUrls];
    newImageUrls[index] = value;
    setImageUrls(newImageUrls);
  };

  const handleRemoveImage = (index: number) => {
    if (imageUrls.length > 1) {
      const newImageUrls = [...imageUrls];
      newImageUrls.splice(index, 1);
      setImageUrls(newImageUrls);
    }
  };

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setMessage(null);
    
    // Add image URLs to the formData
    imageUrls.forEach((url, index) => {
      if (url.trim()) {
        formData.append(`image-${index}`, url);
      }
    });
    
    try {
      const result = await createProduct({}, formData);
      
      if (result.success) {
        setMessage('Product created successfully!');
        // Reset form
        setImageUrls(['']);
        setFormKey(Date.now()); // This forces the form to completely re-render
      } else {
        setMessage(result.message || 'Failed to create product');
      }
    } catch (error) {
      setMessage('An error occurred');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <Card>
        <CardHeader>
          <CardTitle>Add New Product</CardTitle>
          <CardDescription>
            Create a new product to list for sale
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form key={formKey} action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="name">
                Product Name
              </label>
              <Input id="name" name="name" placeholder="Product name" required />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="description">
                Description
              </label>
              <Textarea 
                id="description" 
                name="description" 
                placeholder="Describe your product"
                className="min-h-[100px]"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium" htmlFor="price">
                  Price ($)
                </label>
                <Input 
                  id="price" 
                  name="price" 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  placeholder="0.00" 
                  required 
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium" htmlFor="condition">
                  Condition
                </label>
                <Select name="condition" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select condition" />
                  </SelectTrigger>
                  <SelectContent>
                    {conditions.map((condition) => (
                      <SelectItem key={condition} value={condition}>
                        {condition.replace(/_/g, ' ')}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium" htmlFor="brand">
                  Brand (Optional)
                </label>
                <Input id="brand" name="brand" placeholder="Brand name" />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium" htmlFor="size">
                  Size (Optional)
                </label>
                <Input id="size" name="size" placeholder="Size" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium" htmlFor="category">
                Category
              </label>
              <Select name="category" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium">
                Images
              </label>
              {imageUrls.map((url, index) => (
                <div key={index} className="flex gap-2 items-center">
                  <Input
                    placeholder="Image URL"
                    value={url}
                    onChange={(e) => handleImageChange(index, e.target.value)}
                  />
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleRemoveImage(index)}
                    disabled={imageUrls.length === 1}
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={handleAddImage}
              >
                Add Another Image
              </Button>
            </div>
            
            {message && (
              <div className={`p-3 rounded ${message.includes('success') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {message}
              </div>
            )}
            
            <div className="pt-4">
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Creating...' : 'Create Product'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}; 