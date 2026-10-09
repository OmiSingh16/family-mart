'use client';

import Image from 'next/image';
import Link from 'next/link';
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
    <div className="clay-card group flex flex-col overflow-hidden">
      {/* Image */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square overflow-hidden"
      >
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl">
            🛒
          </div>
        )}

        {/* Discount badge */}
        {hasDiscount && (
          <div
            className="absolute left-3 top-3 rounded-xl px-2.5 py-1 text-xs font-bold"
            style={{
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              color: '#ffffff',
              boxShadow:
                '4px 4px 10px rgba(249,115,22,0.4), inset -1px -1px 3px rgba(0,0,0,0.1), inset 1px 1px 3px rgba(255,255,255,0.3)',
            }}
          >
            {Math.round(product.discount_percent)}% OFF
          </div>
        )}

        {/* Low stock badge */}
        {isLowStock && (
          <div
            className="absolute right-3 top-3 rounded-xl px-2.5 py-1 text-xs font-semibold"
            style={{
              background: '#fef3c7',
              color: '#b45309',
              boxShadow:
                '3px 3px 8px rgba(0,0,0,0.08), inset -1px -1px 3px rgba(0,0,0,0.05), inset 1px 1px 3px rgba(255,255,255,0.9)',
            }}
          >
            Only {product.stock_quantity} left
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link href={`/product/${product.slug}`}>
          <h3
            className="line-clamp-2 text-sm font-semibold transition-colors hover:text-emerald-600"
            style={{ color: '#111827' }}
          >
            {product.name}
          </h3>
        </Link>

        <p className="text-xs font-medium" style={{ color: '#6b7280' }}>
          {product.unit}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span
            className="text-lg font-bold"
            style={{ color: '#111827' }}
          >
            {formatCurrency(product.selling_price)}
          </span>
          {hasDiscount && (
            <span
              className="text-xs line-through"
              style={{ color: '#9ca3af' }}
            >
              {formatCurrency(product.mrp)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <div className="mt-auto pt-2">
          <AddToCartButton product={product} size="sm" />
        </div>
      </div>
    </div>
  );
}