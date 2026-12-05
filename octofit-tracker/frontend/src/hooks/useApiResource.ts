import { useEffect, useState } from 'react';

type ApiRecord = Record<string, unknown>;
type ApiLoader = () => Promise<Record<string, unknown>>;

export function useApiResource(loader: ApiLoader, dataKey: string, label: string) {
  const [items, setItems] = useState<ApiRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');
    loader()
      .then((data) => {
        if (!active) return;
        const value = data[dataKey];
        setItems(Array.isArray(value) ? value.filter(
          (item): item is ApiRecord => typeof item === 'object' && item !== null,
        ) : []);
      })
      .catch(() => {
        if (active) setError(`Unable to load ${label}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dataKey, label, loader]);

  return { items, loading, error };
}
