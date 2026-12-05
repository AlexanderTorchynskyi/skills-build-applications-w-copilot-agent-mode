import { CapabilityCard } from './CapabilityCard.js';
export default function Workouts() {
  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      endpoint={`/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`}
      dataKey="suggestions"
      emptyText="No workout suggestions found."
      renderItem={(workout) => (
        <span>
          {String(workout.title ?? 'Workout')}
          {workout.reason ? ` — ${String(workout.reason)}` : ''}
        </span>
      )}
    />
  );
}
