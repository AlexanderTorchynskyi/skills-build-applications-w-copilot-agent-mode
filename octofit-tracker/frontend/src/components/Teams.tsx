import { CapabilityCard } from './CapabilityCard.js';
export default function Teams() {
  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      endpoint="/api/teams"
      dataKey="teams"
      emptyText="No teams found."
      renderItem={(team) => (
        <span>
          {String(team.name ?? 'Team')}
          {team.mascot ? ` — ${String(team.mascot)}` : ''}
          {Array.isArray(team.members) && team.members.length > 0
            ? ` (${team.members.map(String).join(', ')})`
            : ''}
        </span>
      )}
    />
  );
}
