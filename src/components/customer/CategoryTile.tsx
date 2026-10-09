import Link from 'next/link';
import type { Category } from '@/types/database';

interface Props {
  category: Category;
}

export function CategoryTile({ category }: Props) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="clay-card group flex flex-col items-center gap-3 p-4 transition-all"
    >
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl text-3xl transition-transform group-hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          boxShadow:
            'inset -2px -2px 6px rgba(255,255,255,0.8), inset 2px 2px 6px rgba(22,163,74,0.1)',
        }}
      >
        {category.icon ?? '🛒'}
      </div>
      <span
        className="line-clamp-2 text-center text-xs font-semibold sm:text-sm"
        style={{ color: '#374151' }}
      >
        {category.name}
      </span>
    </Link>
  );
}