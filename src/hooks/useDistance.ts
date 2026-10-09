'use client';

import { useCallback, useRef, useState } from 'react';

interface DistanceResult {
  distance_km: number;
  eligible: boolean;
  radius_km: number;
  shop_lat: number;
  shop_lng: number;
  message: string;
}

export function useDistance() {
  const [result, setResult] = useState<DistanceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Track last checked location to avoid duplicate calls
  const lastChecked = useRef<string | null>(null);

  const checkDistance = useCallback(async (lat: number, lng: number) => {
    // Skip if same location already checked
    const key = `${lat.toFixed(6)},${lng.toFixed(6)}`;
    if (lastChecked.current === key) return;

    lastChecked.current = key;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/distance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lat, lng }),
      });

      if (!response.ok) {
        throw new Error('Failed to check distance');
      }

      const data = await response.json();
      setResult(data);
      return data as DistanceResult;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      setError(message);
      setResult(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []); // ✅ Stable — no dependencies

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    lastChecked.current = null;
  }, []);

  return { result, loading, error, checkDistance, reset };
}