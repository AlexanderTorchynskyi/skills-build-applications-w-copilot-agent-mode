import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Workouts() {
  const load = useCallback(
    () => getJson<Record<string, unknown>>(
      `/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`,
    ),
    [],
  );
  const resource = useApiResource(load, 'suggestions', 'workout suggestions');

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
