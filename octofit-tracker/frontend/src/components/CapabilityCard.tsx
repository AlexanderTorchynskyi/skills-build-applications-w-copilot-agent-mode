import type { ReactNode } from 'react';

type ApiRecord = Record<string, unknown>;
type Props = {
  title: string;
  description: string;
  emptyText: string;
  items: ApiRecord[];
  loading: boolean;
  error: string;
  renderItem: (item: ApiRecord) => ReactNode;
};

export function CapabilityCard({
  title,
  description,
  emptyText,
  items,
  loading,
  error,
  renderItem,
}: Props) {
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
