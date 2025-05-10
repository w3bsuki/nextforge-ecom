'use server';

import { z } from 'zod';
import { auth } from '@repo/auth/server';
import { database, Condition, Prisma } from '@repo/database';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Zod schema for product validation
const ProductSchema = z.object({
  name: z.string().min(3, { message: 'Product name must be at least 3 characters.' }),
  description: z.string().optional(),
  price: z.coerce.number().positive({ message: 'Price must be a positive number.' }),
  images: z.array(z.string().url({ message: 'Invalid image URL.' })).optional(), // Assuming images are URLs for now
  condition: z.nativeEnum(Condition),
  size: z.string().optional(),
  brand: z.string().optional(),
  categoryId: z.string(), // Removed CUID validation for mock data
  // sellerId will be taken from the authenticated user
});

export type CreateProductState = {
  errors?: {
    name?: string[];
    description?: string[];
    price?: string[];
    images?: string[];
    condition?: string[];
    size?: string[];
    brand?: string[];
    categoryId?: string[];
    general?: string[]; // For general errors not specific to a field
  };
  message?: string | null;
  success?: boolean;
};

export async function createProduct(
  prevState: CreateProductState,
  formData: FormData,
): Promise<CreateProductState> {
  try {
    const { userId } = await auth();

    if (!userId) {
      return {
        message: 'Authentication failed: User not found.',
        errors: { general: ['User not authenticated.'] },
        success: false
      };
    }

    // Basic image handling - assumes URLs are passed directly for now.
    // In a real app, you'd handle file uploads here.
    const imageEntries = Array.from(formData.entries())
      .filter(([key]) => key.startsWith('image-'))
      .map(([, value]) => value as string)
      .filter(url => url.trim() !== '');

    const validatedFields = ProductSchema.safeParse({
      name: formData.get('name'),
      description: formData.get('description'),
      price: formData.get('price'),
      images: imageEntries, // For now, we assume URLs are passed as form data directly
      condition: formData.get('condition'),
      size: formData.get('size'),
      brand: formData.get('brand'),
      categoryId: formData.get('category'), // The form uses 'category' as the name for categoryId
    });

    if (!validatedFields.success) {
      console.error('Validation Errors:', validatedFields.error.flatten().fieldErrors);
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Failed to create product due to validation errors.',
        success: false
      };
    }

    const { name, description, price, images, condition, size, brand, categoryId } = validatedFields.data;

    // Check if the DATABASE_URL is set - if not, we're using mock database
    if (!process.env.DATABASE_URL) {
      console.warn('Using mock database for product creation - setting up with mock user and category');
      
      // Log the data we're trying to create
      console.log('Creating product with data:', {
        name,
        description,
        price: typeof price === 'number' ? price : parseFloat(String(price)),
        images,
        condition,
        size,
        brand,
        categoryId,
        userId
      });
    }

    // Ensure condition is of type Prisma.Condition for the database query
    const productData: Prisma.ProductCreateInput = {
      name,
      description,
      price,
      images: images ?? [],
      condition: condition as Condition, // Cast here if necessary, though z.nativeEnum should align
      size,
      brand,
      category: { connect: { id: categoryId } },
      seller: { connect: { id: userId } },
    };

    try {
      // Call to database
      const createdProduct = await database.product.create({ data: productData });
      console.log('Product created successfully:', createdProduct);
      
      // Success! Revalidate and redirect
      revalidatePath('/admin'); // Revalidate the admin product listing page
      
      // Return success before redirecting
      return { 
        message: 'Product created successfully!',
        success: true
      };
      
      // Comment this out for testing - we'll handle redirect from the UI
      // redirect('/admin'); // Redirect to the admin product list
    } catch (error) {
      console.error('Database Error:', error);
      
      // More detailed error logging
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        console.error('Prisma Error Code:', error.code);
        console.error('Prisma Error Message:', error.message);
        
        // Specific Prisma errors can be handled here
        if (error.code === 'P2002') { // Unique constraint failed
          return {
            message: 'A product with this information already exists.',
            errors: { general: ['Duplicate product data.'] },
            success: false
          };
        }
        
        if (error.code === 'P2003') { // Foreign key constraint failed
          return {
            message: 'Database Error: Invalid category or user reference.',
            errors: { general: ['The selected category or user does not exist.'] },
            success: false
          };
        }
        
        if (error.code === 'P2025') { // Record not found
          return {
            message: 'Database Error: Referenced record not found.',
            errors: { general: ['The category or user you\'re trying to connect to does not exist.'] },
            success: false
          };
        }
      }
      
      // If we're in development, let's provide more context
      if (process.env.NODE_ENV !== 'production') {
        return {
          message: `Database Error: ${(error as Error).message || 'Unknown error'}`,
          errors: { 
            general: [
              'There was an error connecting to the database.',
              'Make sure your DATABASE_URL is properly set in .env.local',
              'Check server logs for more details.'
            ] 
          },
          success: false
        };
      }
      
      // Generic error for production
      return {
        message: 'Database Error: Failed to create product.',
        errors: { general: ['Something went wrong with the database. Please try again later.'] },
        success: false
      };
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    return {
      message: 'An unexpected error occurred.',
      errors: { general: ['Server error. Please try again later.'] },
      success: false
    };
  }
} 