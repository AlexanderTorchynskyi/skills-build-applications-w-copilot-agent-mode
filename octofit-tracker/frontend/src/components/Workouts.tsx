import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Workouts() {
  const resource = useApiResource(
    `/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`,
    'suggestions',
    getJson,
    'workout suggestions',
  );

  return (
    <CapabilityCard
      title="Workout suggestions"
      description="Recommend workouts from activity patterns."
      emptyText="No workout suggestions found."
      {...resource}
      renderItem={(workout) => (
        <span>
          {String(workout.title ?? 'Workout')}
          {workout.reason ? ` — ${String(workout.reason)}` : ''}
        </span>
      )}
    />
  );
}
