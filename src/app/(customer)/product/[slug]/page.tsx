import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronLeft,
  Package,
  ShieldCheck,
  Truck,
  Tag,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { AddToCartButton } from '@/components/customer/AddToCartButton';
import { ProductGrid } from '@/components/customer/ProductGrid';
import {
  getProductBySlug,
  getProducts,
  getCategoryBySlug,
} from '@/lib/supabase/queries';
import { formatCurrency } from '@/lib/format';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return { title: 'Product Not Found' };
  }

  return {
    title: product.name,
    description:
      product.description ??
      `Buy ${product.name} (${product.unit}) at Family Mart.`,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Fetch category + related products in parallel
  const [category, relatedProducts] = await Promise.all([
    product.category_id
      ? getProducts({ categorySlug: '', limit: 0 }).then(() =>
          fetchCategoryById(product.category_id)
        )
      : null,
    getProducts({ limit: 4 }),
  ]);

  const hasDiscount = product.discount_percent > 0;
  const savings = product.mrp - product.selling_price;
  const isOutOfStock = product.stock_quantity <= 0;
  const isLowStock =
    product.stock_quantity > 0 &&
    product.stock_quantity <= product.low_stock_threshold;

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <Link
          href="/"
          className="flex items-center gap-1 transition-colors hover:text-brand-green-600"
        >
          <ChevronLeft className="h-4 w-4" />
          Home
        </Link>
        {category && (
          <>
            <span>/</span>
            <Link
              href={`/category/${category.slug}`}
              className="transition-colors hover:text-brand-green-600"
            >
              {category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="line-clamp-1 text-gray-900">{product.name}</span>
      </div>

      {/* Main grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-2xl border bg-gray-50">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-8xl">
              🛒
            </div>
          )}

          {hasDiscount && (
            <Badge className="absolute left-4 top-4 bg-brand-orange-500 text-white">
              {Math.round(product.discount_percent)}% OFF
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-2 text-sm text-gray-500">{product.unit}</p>

          {product.description && (
            <p className="mt-4 text-gray-700">{product.description}</p>
          )}

          {/* Price */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold text-gray-900">
              {formatCurrency(product.selling_price)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-xl text-gray-400 line-through">
                  {formatCurrency(product.mrp)}
                </span>
                <Badge className="bg-brand-green-100 text-brand-green-700 hover:bg-brand-green-100">
                  Save {formatCurrency(savings)}
                </Badge>
              </>
            )}
          </div>

          {/* Stock status */}
          <div className="mt-4">
            {isOutOfStock ? (
              <p className="text-sm font-medium text-red-600">
                ❌ Out of Stock
              </p>
            ) : isLowStock ? (
              <p className="text-sm font-medium text-orange-600">
                ⚠️ Only {product.stock_quantity} left in stock
              </p>
            ) : (
              <p className="text-sm font-medium text-green-600">
                ✅ In Stock
              </p>
            )}
          </div>

          {/* Add to cart */}
          <div className="mt-6">
            <AddToCartButton product={product} size="lg" />
          </div>

          {/* Trust badges */}
          <div className="mt-8 grid gap-3 rounded-2xl border bg-gray-50 p-4 sm:grid-cols-3">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Truck className="h-4 w-4 text-brand-green-600" />
              <span>5 KM delivery</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <ShieldCheck className="h-4 w-4 text-brand-green-600" />
              <span>Quality assured</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Package className="h-4 w-4 text-brand-green-600" />
              <span>Fresh stock</span>
            </div>
          </div>

          {/* SKU + Brand info */}
          <div className="mt-6 space-y-1 text-sm text-gray-500">
            {product.sku && (
              <p className="flex items-center gap-2">
                <Tag className="h-3 w-3" />
                SKU: {product.sku}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-display text-2xl font-bold text-gray-900">
            You may also like
          </h2>
          <ProductGrid
            products={relatedProducts.filter((p) => p.id !== product.id).slice(0, 4)}
          />
        </section>
      )}
    </div>
  );
}

// Helper to fetch category by ID
async function fetchCategoryById(categoryId: string) {
  const { createClient } = await import('@/lib/supabase/server');
  const supabase = await createClient();
  const { data } = await supabase
    .from('categories')
    .select('*')
    .eq('id', categoryId)
    .single();
  return data;
}