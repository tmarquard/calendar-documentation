import { BASE_URL, FRONTEND_URL, EXAMPLE_KALENDER_ID, groups, endpoints } from '../data/apiData';
import CodeBlock from './CodeBlock';
import MethodBadge from './MethodBadge';

export default function OverviewPage() {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', borderRadius: 12, padding: '32px 36px', marginBottom: 28, color: '#f1f5f9' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#38bdf8', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>
          REST API Reference
        </div>
        <h1 style={{ margin: '0 0 12px', fontSize: 28, fontWeight: 800, lineHeight: 1.2 }}>Termine 24 API</h1>
        <p style={{ margin: '0 0 20px', color: '#94a3b8', fontSize: 15, lineHeight: 1.7, maxWidth: 620 }}>
          Online appointment booking system by ASEGO. This documentation was reverse-engineered by inspecting the
          client-side JavaScript source code of{' '}
          <code style={{ color: '#7dd3fc', background: 'rgba(255,255,255,0.08)', padding: '1px 6px', borderRadius: 4 }}>termine24.asego.de</code>.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Chip label="Base URL" value={BASE_URL} />
          <Chip label="Frontend" value={FRONTEND_URL} />
          <Chip label="Auth" value="KalenderID header" />
          <Chip label="Format" value="application/json" />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12, marginBottom: 28 }}>
        <StatCard value={endpoints.length} label="Endpoints" />
        <StatCard value={groups.length} label="Groups" />
        <StatCard value={endpoints.filter(e => e.method === 'GET').length} label="GET" color="#1d4ed8" />
        <StatCard value={endpoints.filter(e => e.method === 'POST').length} label="POST" color="#15803d" />
      </div>

      {/* All endpoints summary */}
      <Section title="All Endpoints">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {endpoints.map(ep => (
            <div key={ep.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#f8fafc', borderRadius: 6, border: '1px solid #e2e8f0' }}>
              <MethodBadge method={ep.method} />
              <code style={{ fontSize: 13, color: '#1e293b', flex: 1, fontFamily: "'Fira Code','Consolas',monospace" }}>{ep.path}</code>
              <span style={{ fontSize: 12, color: '#64748b' }}>{ep.summary}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Example base URL */}
      <Section title="Example Request">
        <CodeBlock language="bash" code={`curl -s \\
  -H "KalenderID: ${EXAMPLE_KALENDER_ID}" \\
  -H "Content-Type: application/json" \\
  "${BASE_URL}/api/Filialen/BaseInfo/"`} />
      </Section>
    </div>
  );
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.07)', borderRadius: 6, padding: '6px 12px', fontSize: 12 }}>
      <span style={{ color: '#64748b', marginRight: 6 }}>{label}:</span>
      <code style={{ color: '#e2e8f0' }}>{value}</code>
    </div>
  );
}

function StatCard({ value, label, color = '#334155' }: { value: number; label: string; color?: string }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '16px', textAlign: 'center' }}>
      <div style={{ fontSize: 28, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{label}</div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', margin: '0 0 12px', paddingBottom: 8, borderBottom: '1px solid #e2e8f0' }}>{title}</h2>
      {children}
    </div>
  );
}
