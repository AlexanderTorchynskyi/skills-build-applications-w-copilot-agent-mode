import { useEffect, useState, type ReactNode } from 'react';
import { getJson } from '../api/client.js';

type ApiRecord = Record<string, unknown>;
type Props = {
  title: string;
  description: string;
  endpoint: string;
  dataKey: string;
  emptyText: string;
  renderItem: (item: ApiRecord) => ReactNode;
};

export function CapabilityCard({
  title,
  description,
  endpoint,
  dataKey,
  emptyText,
  renderItem,
}: Props) {
  const [items, setItems] = useState<ApiRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');
    getJson<ApiRecord>(endpoint)
      .then((data) => {
        if (!active) return;
        const value = data[dataKey];
        setItems(Array.isArray(value) ? value.filter(
          (item): item is ApiRecord => typeof item === 'object' && item !== null,
        ) : []);
      })
      .catch(() => {
        if (active) setError(`Unable to load ${title.toLowerCase()}.`);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dataKey, endpoint, title]);

  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && items.length === 0 && <p>{emptyText}</p>}
        {!loading && !error && items.length > 0 && (
          <ul className="list-group">
            {items.map((item, index) => (
              <li className="list-group-item" key={index}>{renderItem(item)}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
