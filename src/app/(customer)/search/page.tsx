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
    <div
      className="min-h-screen py-6 md:py-10"
      style={{
        background:
          'linear-gradient(135deg, #f0fdf4 0%, #ffffff 50%, #fff7ed 100%)',
      }}
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1
            className="font-display text-3xl font-black tracking-tight md:text-5xl"
            style={{
              color: '#064e3b',
              textShadow:
                '2px 2px 0px rgba(255,255,255,0.8), 4px 4px 12px rgba(6,78,59,0.15)',
            }}
          >
            Search Products
          </h1>
          <p
            className="mt-2 text-sm font-medium md:text-base"
            style={{ color: '#4b5563' }}
          >
            Find what you need from our catalog
          </p>
        </div>

        {/* Search Bar */}
        <div className="mx-auto mb-8 max-w-2xl">
          <SearchBar defaultValue={query} />
        </div>

        {/* Category filter chips — Clay style */}
        <div className="mb-6 flex flex-wrap justify-center gap-2.5">
          {/* All chip */}
          <Link
            href={`/search${query ? `?q=${encodeURIComponent(query)}` : ''}`}
            className="rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
            style={
              !categorySlug
                ? {
                    background:
                      'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                    color: '#ffffff',
                    boxShadow:
                      '6px 6px 14px rgba(22,163,74,0.35), -4px -4px 12px rgba(255,255,255,0.6), inset -2px -2px 4px rgba(0,0,0,0.15), inset 2px 2px 4px rgba(255,255,255,0.25)',
                  }
                : {
                    background: '#ffffff',
                    color: '#374151',
                    boxShadow:
                      '4px 4px 12px rgba(0,0,0,0.06), -3px -3px 10px rgba(255,255,255,0.9)',
                  }
            }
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
                className="rounded-2xl px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={
                  isActive
                    ? {
                        background:
                          'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                        color: '#ffffff',
                        boxShadow:
                          '6px 6px 14px rgba(22,163,74,0.35), -4px -4px 12px rgba(255,255,255,0.6), inset -2px -2px 4px rgba(0,0,0,0.15), inset 2px 2px 4px rgba(255,255,255,0.25)',
                      }
                    : {
                        background: '#ffffff',
                        color: '#374151',
                        boxShadow:
                          '4px 4px 12px rgba(0,0,0,0.06), -3px -3px 10px rgba(255,255,255,0.9)',
                      }
                }
              >
                {cat.icon} {cat.name}
              </Link>
            );
          })}
        </div>

        {/* Results count — Clay badge */}
        <div className="mb-6 flex items-center justify-center">
          <div
            className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-semibold"
            style={{
              background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
              color: '#065f46',
              boxShadow:
                '4px 4px 10px rgba(22,163,74,0.12), -3px -3px 8px rgba(255,255,255,0.9), inset -1px -1px 3px rgba(22,163,74,0.05), inset 1px 1px 3px rgba(255,255,255,0.7)',
            }}
          >
            <span>
              {products.length} result{products.length !== 1 ? 's' : ''}
            </span>
            {query && (
              <>
                <span style={{ color: '#16a34a' }}>•</span>
                <span>
                  for &quot;<strong>{query}</strong>&quot;
                </span>
              </>
            )}
            {categorySlug && (
              <>
                <span style={{ color: '#16a34a' }}>•</span>
                <span>
                  in{' '}
                  <strong>
                    {categories.find((c) => c.slug === categorySlug)?.name ??
                      categorySlug}
                  </strong>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Results */}
        {products.length === 0 ? (
          <div
            className="mx-auto max-w-md rounded-3xl p-10 text-center"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
              boxShadow:
                '12px 12px 32px rgba(22,163,74,0.1), -8px -8px 24px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
            }}
          >
            <div
              className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                background: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
                boxShadow:
                  'inset -3px -3px 8px rgba(22,163,74,0.1), inset 3px 3px 8px rgba(255,255,255,0.7)',
              }}
            >
              <Search className="h-9 w-9" style={{ color: '#16a34a' }} />
            </div>
            <h3
              className="font-display text-xl font-bold"
              style={{ color: '#064e3b' }}
            >
              No products found
            </h3>
            <p className="mt-2 text-sm" style={{ color: '#6b7280' }}>
              {query
                ? `We couldn't find "${query}". Try a different search term.`
                : 'Start typing to search products.'}
            </p>

            {query && (
              <Link
                href="/search"
                className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-2xl px-6 text-sm font-semibold text-white transition-all hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
                  boxShadow:
                    '6px 6px 16px rgba(22,163,74,0.35), -4px -4px 12px rgba(255,255,255,0.4), inset -2px -2px 5px rgba(0,0,0,0.15), inset 2px 2px 5px rgba(255,255,255,0.25)',
                }}
              >
                <Search className="h-4 w-4" />
                Clear Search
              </Link>
            )}
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}