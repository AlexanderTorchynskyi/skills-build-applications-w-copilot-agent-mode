import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { useApiResource } from '../hooks/useApiResource.js';

export default function Teams() {
  const load = useCallback(
    () => getJson<Record<string, unknown>>('/api/teams'),
    [],
  );
  const resource = useApiResource(load, 'teams', 'teams');

  return (
    <CapabilityCard
      title="Teams"
      description="Manage teams and members."
      emptyText="No teams found."
      {...resource}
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
