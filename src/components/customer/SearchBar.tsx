'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';

interface Props {
  defaultValue?: string;
  autoNavigate?: boolean;
}

export function SearchBar({ defaultValue = '', autoNavigate = true }: Props) {
  const [query, setQuery] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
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
      {/* Search icon — left */}
      <div
        className="pointer-events-none absolute left-4 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl"
        style={{
          background: focused
            ? 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)'
            : '#f3f4f6',
          boxShadow: focused
            ? 'inset -2px -2px 4px rgba(255,255,255,0.8), inset 2px 2px 4px rgba(22,163,74,0.08)'
            : 'inset -2px -2px 4px rgba(255,255,255,0.9), inset 2px 2px 4px rgba(0,0,0,0.04)',
          transition: 'all 0.2s ease',
        }}
      >
        <Search
          className="h-4 w-4"
          style={{ color: focused ? '#16a34a' : '#9ca3af' }}
        />
      </div>

      {/* Input — clay inset */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search for atta, milk, biscuits..."
        className="h-14 w-full rounded-2xl pl-16 pr-14 text-base font-medium outline-none transition"
        style={{
          background: '#ffffff',
          color: '#111827',
          border: 'none',
          boxShadow: focused
            ? '8px 8px 20px rgba(22,163,74,0.12), -6px -6px 16px rgba(255,255,255,1), inset -2px -2px 6px rgba(22,163,74,0.05), inset 2px 2px 6px rgba(255,255,255,0.9), 0 0 0 3px rgba(34,197,94,0.15)'
            : '8px 8px 20px rgba(0,0,0,0.06), -6px -6px 16px rgba(255,255,255,1), inset -2px -2px 6px rgba(0,0,0,0.03), inset 2px 2px 6px rgba(255,255,255,0.9)',
        }}
      />

      {/* Clear button — right */}
      {query && (
        <button
          type="button"
          onClick={() => setQuery('')}
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl transition hover:-translate-y-1/2 hover:scale-110"
          style={{
            background: '#f3f4f6',
            boxShadow:
              '3px 3px 8px rgba(0,0,0,0.06), -2px -2px 6px rgba(255,255,255,0.9)',
          }}
          aria-label="Clear search"
        >
          <X className="h-4 w-4" style={{ color: '#6b7280' }} />
        </button>
      )}
    </form>
  );
}