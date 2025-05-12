'use server';

import { auth } from '@repo/auth/server';
import { Condition, type Prisma, database } from '@repo/database';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

// Zod schema for product validation
const ProductSchema = z.object({
  name: z
    .string()
    .min(3, { message: 'Product name must be at least 3 characters.' }),
  description: z.string().optional(),
  price: z.coerce
    .number()
    .positive({ message: 'Price must be a positive number.' }),
  images: z.array(z.string().url({ message: 'Invalid image URL.' })).optional(),
  condition: z.nativeEnum(Condition),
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
    const { userId } = await auth();

    if (!userId) {
      return {
        message: 'Authentication failed: User not found.',
        errors: { general: ['User not authenticated.'] },
        success: false,
      };
    }

    // Basic image handling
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

    try {
      // Product data object
      const productData = {
        name,
        description,
        price,
        images: images ?? [],
        condition: condition as Condition,
        size,
        brand,
        category: { connect: { id: categoryId } },
        seller: { connect: { id: userId } },
      };

      // Create product in database
      const createdProduct = await database.product.create({
        data: productData as Prisma.ProductCreateInput,
      });

      // Revalidate paths
      revalidatePath('/admin');

      return {
        message: 'Product created successfully!',
        success: true,
      };
    } catch (error) {
      console.error('Database Error:', error);

      // Generic error
      return {
        message: 'Database Error: Failed to create product.',
        errors: {
          general: [
            'Something went wrong with the database. Please try again later.',
          ],
        },
        success: false,
      };
    }
  } catch (error) {
    console.error('Unexpected error:', error);
    return {
      message: 'An unexpected error occurred.',
      errors: { general: ['Server error. Please try again later.'] },
      success: false,
    };
  }
}
