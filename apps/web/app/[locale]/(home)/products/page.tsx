import { getDictionary } from '@repo/internationalization';
import { createMetadata } from '@repo/seo/metadata';
import type { Metadata } from 'next';
import { NewProduct } from '../components/admin/new-product';
import { getProducts, getCategories } from '../actions/products';
import Image from 'next/image';
import Link from 'next/link';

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
    title: "Products - Threadly",
    description: "Add and manage products on Threadly"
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
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      
      {/* Add new product form */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Add New Product</h2>
        <NewProduct dictionary={dictionary} categories={categories} />
      </section>
      
      {/* Display products */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Your Products</h2>
        
        {products.length === 0 ? (
          <div className="text-center p-8 border rounded-lg bg-muted/20">
            <p className="text-muted-foreground">No products added yet.</p>
            <p className="text-sm">Use the form above to add your first product.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div 
                key={product.id}
                className="border rounded-lg overflow-hidden"
              >
                <div className="aspect-square relative bg-muted/20 flex items-center justify-center">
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
                  <div className="flex items-center gap-1 mb-1">
                    <span className="text-xs text-muted-foreground">
                      {product.category?.name || 'Uncategorized'}
                    </span>
                  </div>
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                    {product.description || 'No description'}
                  </p>
                  <div className="flex justify-between items-center">
                    <p className="font-bold">${Number(product.price).toFixed(2)}</p>
                    <span className="text-xs px-2 py-1 bg-muted rounded-full">
                      {String(product.condition).replace(/_/g, ' ')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-3">
                    <div className="flex items-center gap-2">
                      {product.seller.avatar && (
                        <div className="w-6 h-6 rounded-full overflow-hidden">
                          <Image 
                            src={product.seller.avatar} 
                            alt={product.seller.name || 'Seller'}
                            width={24}
                            height={24}
                            className="object-cover"
                          />
                        </div>
                      )}
                      <span className="text-xs text-muted-foreground">{product.seller.name || 'Unknown Seller'}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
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