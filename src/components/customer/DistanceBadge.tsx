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
      <div className="flex items-center gap-2 rounded-lg border bg-gray-50 p-3 text-sm text-gray-600">
        <Loader2 className="h-4 w-4 animate-spin" />
        Checking delivery availability...
      </div>
    );
  }

  if (eligible === null) {
    return null;
  }

  if (eligible) {
    return (
      <div className="flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
        <div>
          <p className="text-sm font-semibold text-green-800">
            We deliver to your location!
          </p>
          {distanceKm !== undefined && (
            <p className="mt-0.5 text-xs text-green-700">
              {formatDistance(distanceKm)} away from our store
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-3">
      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
      <div>
        <p className="text-sm font-semibold text-red-800">
          Sorry, we don&apos;t deliver here
        </p>
        <p className="mt-0.5 text-xs text-red-700">
          {message ??
            'Family Mart currently delivers only within 5 KM of our store.'}
        </p>
      </div>
    </div>
  );
}