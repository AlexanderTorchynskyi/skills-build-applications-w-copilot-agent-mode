import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Leaderboard() {
  const resource = useApiResource('/api/leaderboard', 'leaderboard', getJson, 'leaderboard');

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
