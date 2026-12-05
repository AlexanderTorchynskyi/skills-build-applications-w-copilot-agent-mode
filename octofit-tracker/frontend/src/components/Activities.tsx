import { CapabilityCard } from './CapabilityCard.js';
export default function Activities() {
  return (
    <CapabilityCard
      title="Activities"
      description="Track student activity minutes and points."
      endpoint="/api/activities"
      dataKey="activities"
      emptyText="No activities found."
      renderItem={(activity) => (
        <span>
          {String(activity.type ?? 'Activity')} — {String(activity.minutes ?? 0)} minutes
          {activity.points !== undefined ? `, ${String(activity.points)} points` : ''}
        </span>
      )}
    />
  );
}
