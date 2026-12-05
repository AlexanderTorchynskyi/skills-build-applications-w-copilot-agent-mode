import { CapabilityCard } from './CapabilityCard.js';
export default function Leaderboard() {
  return (
    <CapabilityCard
      title="Leaderboard"
      description="Compare team point totals."
      endpoint="/api/leaderboard"
      dataKey="leaderboard"
      emptyText="No leaderboard scores found."
      renderItem={(entry) => (
        <span>
          {entry.rank !== undefined ? `${String(entry.rank)}. ` : ''}
          {String(entry.teamName ?? 'Unknown team')} — {String(entry.totalPoints ?? 0)} points
        </span>
      )}
    />
  );
}
