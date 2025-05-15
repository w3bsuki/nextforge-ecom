import { getDictionary } from '@repo/internationalization';
import { createMetadata } from '@repo/seo/metadata';
import type { Metadata } from 'next';
import Image from 'next/image';
import { getCategories, getProducts } from '../actions/products';
import { NewProduct } from '../components/admin/new-product';

type ProductsPageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export const generateMetadata = async ({
  params,
}: ProductsPageProps): Promise<Metadata> => {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return createMetadata({
    title: 'Products - Threadly',
    description: 'Add and manage products on Threadly',
  });
};

const ProductsPage = async ({ params }: ProductsPageProps) => {
  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  // Fetch products and categories from the database
  const products = await getProducts();
  const categories = await getCategories();

  return (
    <div className="container mx-auto py-12">
      <h1 className="mb-6 font-bold text-3xl">Products</h1>

      {/* Add new product form */}
      <section className="mb-12">
        <h2 className="mb-4 font-bold text-2xl">Add New Product</h2>
        <NewProduct dictionary={dictionary} categories={categories} />
      </section>

      {/* Display products */}
      <section>
        <h2 className="mb-4 font-bold text-2xl">Your Products</h2>

        {products.length === 0 ? (
          <div className="rounded-lg border bg-muted/20 p-8 text-center">
            <p className="text-muted-foreground">No products added yet.</p>
            <p className="text-sm">
              Use the form above to add your first product.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-lg border"
              >
                <div className="relative flex aspect-square items-center justify-center bg-muted/20">
                  {product.images && product.images.length > 0 ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <span className="text-muted-foreground">No image</span>
                  )}
                </div>
                <div className="p-4">
                  <div className="mb-1 flex items-center gap-1">
                    <span className="text-muted-foreground text-xs">
                      {product.category?.name || 'Uncategorized'}
                    </span>
                  </div>
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="mb-2 line-clamp-2 text-muted-foreground text-sm">
                    {product.description || 'No description'}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="font-bold">
                      ${Number(product.price).toFixed(2)}
                    </p>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs">
                      {String(product.condition).replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {product.user.avatar && (
                        <div className="h-6 w-6 overflow-hidden rounded-full">
                          <Image
                            src={product.user.avatar}
                            alt={product.user.name || 'User'}
                            width={24}
                            height={24}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <span className="text-muted-foreground text-xs">
                        {product.user.name || 'Unknown User'}
                      </span>
                    </div>
                    <span className="text-muted-foreground text-xs">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductsPage;
