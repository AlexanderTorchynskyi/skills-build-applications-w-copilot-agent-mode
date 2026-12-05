import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Leaderboard() {
  const load = useCallback(
    () => getJson<Record<string, unknown>>('/api/leaderboard'),
    [],
  );
  const resource = useApiResource(load, 'leaderboard', 'leaderboard');

  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      emptyText="No leaderboard scores found."
      {...resource}
      renderItem={(entry) => (
        <span>
          {entry.rank !== undefined ? `${String(entry.rank)}. ` : ''}
          {String(entry.teamName ?? 'Unknown team')} — {String(entry.totalPoints ?? 0)} points
        </span>
      )}
    />
  );
}
