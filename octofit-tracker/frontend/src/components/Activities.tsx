import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Activities() {
  const resource = useApiResource('/api/activities', 'activities', getJson, 'activities');

  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      emptyText="No activities found."
      {...resource}
      renderItem={(activity) => (
        <span>
          {String(activity.type ?? 'Activity')} — {String(activity.minutes ?? 0)} minutes
          {activity.points !== undefined ? `, ${String(activity.points)} points` : ''}
        </span>
      )}
    />
  );
}
