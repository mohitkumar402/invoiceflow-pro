'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * Generic hook for API calls with:
 * - Loading state
 * - Error handling
 * - Automatic fallback to mock data if backend unreachable
 * - Refetch capability
 */
export function useApi<T>(
  fetchFn: () => Promise<T>,
  fallbackData?: T,
  deps: any[] = []
): UseApiState<T> {
  const [data, setData] = useState<T | null>(fallbackData ?? null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchRef = useRef(fetchFn);
  fetchRef.current = fetchFn;

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchRef.current();
      setData(result);
    } catch (err: any) {
      // If backend not reachable, use fallback (mock data)
      if (fallbackData !== undefined) {
        setData(fallbackData);
        console.warn('[API] Backend unreachable, using mock data:', err.message);
      } else {
        setError(err.message || 'Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    execute();
  }, [execute]);

  return { data, loading, error, refetch: execute };
}

/**
 * Hook for mutations (POST/PUT/PATCH/DELETE)
 */
export function useMutation<TData, TResult>(
  mutateFn: (data: TData) => Promise<TResult>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TResult | null>(null);

  const mutate = useCallback(async (data: TData): Promise<TResult | null> => {
    setLoading(true);
    setError(null);
    try {
      const res = await mutateFn(data);
      setResult(res);
      return res;
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      return null;
    } finally {
      setLoading(false);
    }
  }, [mutateFn]);

  return { mutate, loading, error, result };
}
