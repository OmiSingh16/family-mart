'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useDebounce } from '@/hooks/useDebounce';

interface Props {
  defaultValue?: string;
  autoNavigate?: boolean;
}

export function SearchBar({ defaultValue = '', autoNavigate = true }: Props) {
  const [query, setQuery] = useState(defaultValue);
  const router = useRouter();
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (!autoNavigate) return;
    if (debouncedQuery === defaultValue) return;

    const trimmed = debouncedQuery.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }, [debouncedQuery, router, defaultValue, autoNavigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/search');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
      <Input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for atta, milk, biscuits..."
        className="h-12 pl-10 pr-12 text-base"
      />
      {query && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => setQuery('')}
          className="absolute right-1 top-1/2 h-9 w-9 -translate-y-1/2"
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </form>
  );
}