import { endpoints, groups } from '../data/apiData';
import EndpointCard from './EndpointCard';

interface Props {
  groupId: string;
}

export default function GroupPage({ groupId }: Props) {
  const group = groups.find(g => g.id === groupId);
  const groupEndpoints = endpoints.filter(e => e.group === groupId);

  if (!group) return null;

  return (
    <div>
      {/* Group header */}
      <div style={{
        borderLeft: `4px solid ${group.color}`,
        paddingLeft: 16,
        marginBottom: 28,
      }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', margin: '0 0 6px' }}>{group.label}</h1>
        <p style={{ fontSize: 14, color: '#64748b', margin: 0, lineHeight: 1.6 }}>{group.description}</p>
        <div style={{ marginTop: 8, fontSize: 12, color: '#94a3b8' }}>
          {groupEndpoints.length} endpoint{groupEndpoints.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Endpoint cards */}
      {groupEndpoints.map(ep => (
        <EndpointCard key={ep.id} endpoint={ep} />
      ))}
    </div>
  );
}
