import Link from 'next/link';
import type { Category } from '@/types/database';

interface Props {
  category: Category;
}

export function CategoryTile({ category }: Props) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex flex-col items-center gap-2 rounded-xl border bg-white p-4 transition-all hover:-translate-y-1 hover:border-brand-green-300 hover:shadow-md"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-green-50 text-2xl transition-transform group-hover:scale-110">
        {category.icon ?? '🛒'}
      </div>
      <span className="line-clamp-2 text-center text-xs font-medium text-gray-700 group-hover:text-brand-green-700 sm:text-sm">
        {category.name}
      </span>
    </Link>
  );
}