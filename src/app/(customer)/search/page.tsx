import Link from 'next/link';
import { Search } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/supabase/queries';
import { ProductGrid } from '@/components/customer/ProductGrid';
import { SearchBar } from '@/components/customer/SearchBar';


export const revalidate = 30;

interface Props {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
  }>;
}

export const metadata = {
  title: 'Search Products',
  description: 'Search groceries at Family Mart',
};

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q?.trim() ?? '';
  const categorySlug = params.category ?? '';
  const sortBy = (params.sort as 'name' | 'price_asc' | 'price_desc' | 'newest') ?? 'name';

  const [products, categories] = await Promise.all([
    getProducts({
      search: query || undefined,
      categorySlug: categorySlug || undefined,
      sortBy,
      limit: 100,
    }),
    getCategories(),
  ]);

  return (
    <div className="container mx-auto px-4 py-6 md:py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-gray-900 md:text-4xl">
          Search Products
        </h1>
        <p className="mt-1 text-gray-600">
          Find what you need from our catalog
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar defaultValue={query} />
      </div>

      {/* Category filter chips */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          href={`/search${query ? `?q=${encodeURIComponent(query)}` : ''}`}
          className={`rounded-full border px-4 py-2 text-sm transition ${
            !categorySlug
              ? 'border-brand-green-600 bg-brand-green-600 text-white'
              : 'border-gray-200 bg-white text-gray-700 hover:border-brand-green-300'
          }`}
        >
          All
        </Link>
        {categories.map((cat) => {
          const isActive = categorySlug === cat.slug;
          const qs = new URLSearchParams();
          if (query) qs.set('q', query);
          qs.set('category', cat.slug);

          return (
            <Link
              key={cat.id}
              href={`/search?${qs.toString()}`}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? 'border-brand-green-600 bg-brand-green-600 text-white'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-brand-green-300'
              }`}
            >
              {cat.icon} {cat.name}
            </Link>
          );
        })}
      </div>

      {/* Results count */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {products.length} result{products.length !== 1 ? 's' : ''}
          {query && (
            <>
              {' '}
              for <strong>&quot;{query}&quot;</strong>
            </>
          )}
        </p>
      </div>

      {/* Results */}
      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-gray-50 py-20 text-center">
          <Search className="mx-auto mb-4 h-12 w-12 text-gray-300" />
          <h3 className="font-display text-xl font-semibold text-gray-900">
            No products found
          </h3>
          <p className="mt-2 text-gray-500">
            {query
              ? `We couldn't find "${query}". Try a different search term.`
              : 'Start typing to search products.'}
          </p>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}