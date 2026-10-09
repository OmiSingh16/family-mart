import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { getCategoryBySlug, getProducts } from '@/lib/supabase/queries';
import { ProductGrid } from '@/components/customer/ProductGrid';

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return { title: 'Category Not Found' };
  }

  return {
    title: category.name,
    description:
      category.description ??
      `Shop ${category.name} at Family Mart. Home delivery within 5 KM.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = await getProducts({ categorySlug: slug, limit: 100 });

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Breadcrumb */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <Link
          href="/"
          className="flex items-center gap-1 transition-colors hover:text-brand-green-600"
        >
          <ChevronLeft className="h-4 w-4" />
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-900">{category.name}</span>
      </div>

      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        {category.icon && (
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green-100 text-3xl">
            {category.icon}
          </div>
        )}
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
            {category.name}
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            {products.length} product{products.length !== 1 ? 's' : ''}{' '}
            available
          </p>
        </div>
      </div>

      {/* Products */}
      <ProductGrid
        products={products}
        emptyMessage={`No products in ${category.name} yet. Check back soon!`}
      />
    </div>
  );
}