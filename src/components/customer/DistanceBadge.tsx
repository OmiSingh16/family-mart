'use client';

import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { formatDistance } from '@/lib/format';

interface Props {
  eligible: boolean | null;
  distanceKm?: number;
  loading?: boolean;
  message?: string;
}

export function DistanceBadge({
  eligible,
  distanceKm,
  loading,
  message,
}: Props) {
  if (loading) {
    return (
      <div
        className="flex items-center gap-3 rounded-2xl p-4"
        style={{
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
          boxShadow:
            'inset 3px 3px 8px rgba(59,130,246,0.08), inset -3px -3px 8px rgba(255,255,255,0.8)',
        }}
      >
        <Loader2
          className="h-5 w-5 animate-spin"
          style={{ color: '#3b82f6' }}
        />
        <span className="text-sm font-medium" style={{ color: '#1e40af' }}>
          Checking delivery availability...
        </span>
      </div>
    );
  }

  if (eligible === null) {
    return null;
  }

  if (eligible) {
    return (
      <div
        className="flex items-start gap-3 rounded-2xl p-4"
        style={{
          background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
          boxShadow:
            '6px 6px 16px rgba(22,163,74,0.15), -4px -4px 12px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(22,163,74,0.05), inset 2px 2px 6px rgba(255,255,255,0.8)',
        }}
      >
        <CheckCircle2
          className="mt-0.5 h-6 w-6 shrink-0"
          style={{ color: '#16a34a' }}
        />
        <div>
          <p className="text-sm font-bold" style={{ color: '#065f46' }}>
            ✅ We deliver to your location!
          </p>
          {distanceKm !== undefined && (
            <p className="mt-1 text-xs font-medium" style={{ color: '#047857' }}>
              📍 {formatDistance(distanceKm)} away from our store
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex items-start gap-3 rounded-2xl p-4"
      style={{
        background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
        boxShadow:
          '6px 6px 16px rgba(220,38,38,0.15), -4px -4px 12px rgba(255,255,255,0.9), inset -2px -2px 6px rgba(220,38,38,0.05), inset 2px 2px 6px rgba(255,255,255,0.8)',
      }}
    >
      <XCircle
        className="mt-0.5 h-6 w-6 shrink-0"
        style={{ color: '#dc2626' }}
      />
      <div>
        <p className="text-sm font-bold" style={{ color: '#991b1b' }}>
          ❌ Sorry, we don&apos;t deliver here
        </p>
        <p className="mt-1 text-xs font-medium" style={{ color: '#b91c1c' }}>
          {message ?? 'Family Mart currently delivers only within 5 KM of our store.'}
        </p>
      </div>
    </div>
  );
}