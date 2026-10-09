'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { AddToCartButton } from './AddToCartButton';
import { formatCurrency } from '@/lib/format';
import type { Product } from '@/types/database';

interface Props {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: Props) {
  const hasDiscount = product.discount_percent > 0;
  const isLowStock =
    product.stock_quantity > 0 &&
    product.stock_quantity <= product.low_stock_threshold;

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-gray-50"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl">
            🛒
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {hasDiscount && (
            <Badge className="bg-brand-orange-500 text-white hover:bg-brand-orange-600">
              {Math.round(product.discount_percent)}% OFF
            </Badge>
          )}
          {isLowStock && (
            <Badge variant="outline" className="bg-white text-orange-600">
              Only {product.stock_quantity} left
            </Badge>
          )}
        </div>
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-3">
        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 text-sm font-medium text-gray-900 transition-colors hover:text-brand-green-700">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-gray-500">{product.unit}</p>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-gray-900">
            {formatCurrency(product.selling_price)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-gray-400 line-through">
              {formatCurrency(product.mrp)}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <div className="mt-auto pt-2">
          <AddToCartButton product={product} size="sm" />
        </div>
      </div>
    </div>
  );
}