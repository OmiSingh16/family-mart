import { ProductCard } from './ProductCard';
import type { Product } from '@/types/database';

interface Props {
  products: Product[];
  emptyMessage?: string;
  priorityCount?: number; // Number of products to eager load (above the fold)
}

export function ProductGrid({
  products,
  emptyMessage = 'No products found',
  priorityCount = 4,
}: Props) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed bg-gray-50 py-16 text-center">
        <p className="text-gray-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={index < priorityCount}
        />
      ))}
    </div>
  );
}