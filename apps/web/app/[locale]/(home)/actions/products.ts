'use server';

import { database } from '@repo/database';
import type { User } from '@repo/database';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// Simplified version of the product schema
const ProductSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Product name must be at least 3 characters.' }),
  description: z.string().optional(),
  price: z.coerce
    .number()
    .positive({ message: 'Price must be a positive number.' }),
  images: z.array(z.string().url({ message: 'Invalid image URL.' })).optional(),
  condition: z.enum([
    'NEW_WITH_TAGS',
    'NEW_WITHOUT_TAGS',
    'LIKE_NEW',
    'GENTLY_USED',
    'WELL_WORN',
    'VINTAGE',
  ]),
  size: z.string().optional(),
  brand: z.string().optional(),
  categoryId: z.string(),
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
    general?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function createProduct(
  prevState: CreateProductState,
  formData: FormData
): Promise<CreateProductState> {
  try {
    // For now, we'll use a mock user ID until authentication is set up
    // In a real application, this would come from an authentication system
    const userId = 'mock-user-123';

    // Extract image URLs from the form data
    const imageEntries = Array.from(formData.entries())
      .filter(([key]) => key.startsWith('image-'))
      .map(([, value]) => value as string)
      .filter((url) => url.trim() !== '');

    const validatedFields = ProductSchema.safeParse({
      name: formData.get('name'),
      description: formData.get('description'),
      price: formData.get('price'),
      images: imageEntries,
      condition: formData.get('condition'),
      size: formData.get('size'),
      brand: formData.get('brand'),
      categoryId: formData.get('category'),
    });

    if (!validatedFields.success) {
      console.error(
        'Validation errors:',
        validatedFields.error.flatten().fieldErrors
      );
      return {
        errors: validatedFields.error.flatten().fieldErrors,
        message: 'Failed to create product due to validation errors.',
        success: false,
      };
    }

    const {
      name,
      description,
      price,
      images,
      condition,
      size,
      brand,
      categoryId,
    } = validatedFields.data;

    // First, make sure the category exists
    const category = await database.category.findUnique({
      where: { id: categoryId },
    });

    if (!category) {
      return {
        errors: {
          categoryId: ['Selected category does not exist.'],
          general: ['Invalid category selection.'],
        },
        message: 'Failed to create product: category not found.',
        success: false,
      };
    }

    // Create or find the user (this is a mock implementation)
    let user: User | null;
    try {
      // Try to find the user first
      user = await database.user.findUnique({
        where: { id: userId },
      });

      // If user doesn't exist, create a mock user
      if (!user) {
        user = await database.user.create({
          data: {
            id: userId,
            username: 'mockuser',
            name: 'Mock User',
            email: 'mockuser@example.com',
            avatar:
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
          },
        });
      }
    } catch (error) {
      console.error('Error with user:', error);
      return {
        message: 'User error: Could not create or find user record.',
        errors: { general: ['Authentication error.'] },
        success: false,
      };
    }

    // Create the product using the database
    try {
      const createdProduct = await database.product.create({
        data: {
          name,
          description,
          price,
          images: images ?? [],
          condition,
          size,
          brand,
          category: { connect: { id: categoryId } },
          seller: { connect: { id: userId } },
        },
      });

      console.log('Product created successfully:', createdProduct);

      // Revalidate all relevant paths
      revalidatePath('/[locale]/(home)');
      revalidatePath('/[locale]/(home)/products');

      return {
        message: 'Product created successfully!',
        success: true,
      };
    } catch (error) {
      console.error('Database Error:', error);
      return {
        message: 'Database Error: Failed to create product.',
        errors: { general: ['Something went wrong with the database.'] },
        success: false,
      };
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    return {
      message: 'An unexpected error occurred.',
      errors: { general: ['Please try again later.'] },
      success: false,
    };
  }
}

// Get all products
export async function getProducts() {
  try {
    const products = await database.product.findMany({
      include: {
        category: true,
        seller: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// Get categories
export async function getCategories() {
  try {
    const categories = await database.category.findMany();
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}
