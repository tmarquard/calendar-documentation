import { groups, endpoints } from '../data/apiData';

type Section = 'overview' | 'auth' | 'flow' | 'urlparams' | string;

interface Props {
  active: Section;
  onSelect: (s: Section) => void;
}

export default function Sidebar({ active, onSelect }: Props) {
  const methodCount = (groupId: string) => endpoints.filter(e => e.group === groupId).length;

  return (
    <nav style={{
      width: 260,
      flexShrink: 0,
      background: '#0f172a',
      color: '#e2e8f0',
      height: '100vh',
      overflowY: 'auto',
      position: 'sticky',
      top: 0,
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Logo / title */}
      <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid #1e293b' }}>
        <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>API Docs</div>
        <div style={{ fontSize: 17, fontWeight: 700, color: '#f1f5f9', lineHeight: 1.3 }}>Termine 24</div>
        <div style={{ fontSize: 11, color: '#64748b', marginTop: 4 }}>termine24api.asego.de</div>
        <div style={{ marginTop: 10, display: 'inline-block', background: '#064e3b', color: '#34d399', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10, letterSpacing: '0.08em' }}>v1 · Live</div>
      </div>

      {/* Nav items */}
      <div style={{ flex: 1, padding: '12px 0' }}>
        <NavItem label="Overview" active={active === 'overview'} onClick={() => onSelect('overview')} />
        <NavItem label="Authentication" active={active === 'auth'} onClick={() => onSelect('auth')} icon="🔑" />
        <NavItem label="Booking Flow" active={active === 'flow'} onClick={() => onSelect('flow')} icon="🗺" />
        <NavItem label="URL Parameters" active={active === 'urlparams'} onClick={() => onSelect('urlparams')} icon="🔗" />

        <div style={{ padding: '12px 20px 4px', fontSize: 10, fontWeight: 700, color: '#475569', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Endpoints
        </div>

        {groups.map(g => (
          <NavItem
            key={g.id}
            label={g.label}
            count={methodCount(g.id)}
            active={active === g.id}
            onClick={() => onSelect(g.id)}
            color={g.color}
          />
        ))}
      </div>

      {/* Footer */}
      <div style={{ padding: '12px 20px', borderTop: '1px solid #1e293b', fontSize: 11, color: '#475569' }}>
        Discovered via reverse engineering<br />
        <span style={{ color: '#334155' }}>Source: termine24.asego.de JS files</span>
      </div>
    </nav>
  );
}

function NavItem({
  label, active, onClick, icon, count, color
}: {
  label: string; active: boolean; onClick: () => void;
  icon?: string; count?: number; color?: string;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 20px',
        background: active ? '#1e293b' : 'transparent',
        border: 'none',
        borderLeft: active ? `3px solid ${color ?? '#6366f1'}` : '3px solid transparent',
        color: active ? '#f1f5f9' : '#94a3b8',
        fontSize: 13,
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.15s',
      }}
    >
      {color && !icon && (
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      )}
      {icon && <span style={{ fontSize: 13 }}>{icon}</span>}
      <span style={{ flex: 1 }}>{label}</span>
      {count !== undefined && (
        <span style={{
          background: active ? '#334155' : '#1e293b',
          color: '#64748b',
          fontSize: 10,
          fontWeight: 700,
          borderRadius: 10,
          padding: '1px 7px',
        }}>{count}</span>
      )}
    </button>
  );
}
