import { useState } from 'react';
import type { Endpoint } from '../data/apiData';
import { BASE_URL } from '../data/apiData';
import MethodBadge from './MethodBadge';
import CodeBlock from './CodeBlock';

const statusColor = (s: number) => {
  if (s >= 200 && s < 300) return { bg: '#dcfce7', text: '#15803d', border: '#86efac' };
  if (s >= 300 && s < 400) return { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' };
  if (s >= 400 && s < 500) return { bg: '#fef9c3', text: '#854d0e', border: '#fde047' };
  return { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' };
};

export default function EndpointCard({ endpoint }: { endpoint: Endpoint }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      id={endpoint.id}
      style={{
        border: '1px solid #e2e8f0',
        borderRadius: 8,
        marginBottom: 12,
        overflow: 'hidden',
        background: '#fff',
        boxShadow: open ? '0 4px 16px rgba(0,0,0,0.08)' : '0 1px 3px rgba(0,0,0,0.04)',
        transition: 'box-shadow 0.2s',
      }}
    >
      {/* Header row */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 18px',
          background: open ? '#f8fafc' : '#fff',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          borderBottom: open ? '1px solid #e2e8f0' : 'none',
        }}
      >
        <MethodBadge method={endpoint.method} />
        <code style={{ fontSize: 14, color: '#1e293b', fontFamily: "'Fira Code','Consolas',monospace", flexShrink: 0, fontWeight: 600 }}>
          {endpoint.path}
        </code>
        <span style={{ fontSize: 13, color: '#64748b', flex: 1 }}>{endpoint.summary}</span>
        <span style={{ fontSize: 12, color: '#94a3b8', marginLeft: 8 }}>{open ? '▲' : '▼'}</span>
      </button>

      {/* Expanded body */}
      {open && (
        <div style={{ padding: '20px 24px' }}>
          {/* Description */}
          <p style={{ margin: '0 0 20px', color: '#475569', fontSize: 14, lineHeight: 1.7 }}>
            {endpoint.description}
          </p>

          {/* Full URL */}
          <div style={{ marginBottom: 20 }}>
            <Label>Request URL</Label>
            <CodeBlock code={`${BASE_URL}${endpoint.path}`} language="text" />
          </div>

          {/* Parameters */}
          {endpoint.parameters && endpoint.parameters.length > 0 && (
            <div style={{ marginBottom: 20 }}>
              <Label>Parameters</Label>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ background: '#f1f5f9' }}>
                    {['Name', 'In', 'Required', 'Type', 'Description', 'Example'].map(h => (
                      <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontWeight: 600, color: '#374151', border: '1px solid #e2e8f0' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {endpoint.parameters.map(p => (
                    <tr key={p.name} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>
                        <code style={{ color: '#7c3aed', fontWeight: 600 }}>{p.name}</code>
                      </td>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>
                        <span style={{ background: '#f1f5f9', borderRadius: 4, padding: '1px 6px', fontSize: 12, color: '#475569' }}>{p.in}</span>
                      </td>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                        {p.required ? <span style={{ color: '#dc2626', fontWeight: 700 }}>✓</span> : <span style={{ color: '#94a3b8' }}>—</span>}
                      </td>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>
                        <code style={{ color: '#0369a1', fontSize: 12 }}>{p.type}</code>
                      </td>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#475569' }}>{p.description}</td>
                      <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}>
                        {p.example && <code style={{ color: '#64748b', fontSize: 12 }}>{p.example}</code>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Request body */}
          {endpoint.requestBody && (
            <div style={{ marginBottom: 20 }}>
              <Label>Request Body <span style={{ fontWeight: 400, color: '#64748b', fontSize: 12 }}>application/json</span></Label>
              <p style={{ fontSize: 13, color: '#64748b', margin: '4px 0 6px' }}>{endpoint.requestBody.description}</p>
              <CodeBlock code={endpoint.requestBody.example} language="json" />
            </div>
          )}

          {/* Responses */}
          <div style={{ marginBottom: endpoint.notes ? 20 : 0 }}>
            <Label>Responses</Label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
              {endpoint.responses.map((r, i) => {
                const c = statusColor(r.status);
                return (
                  <div key={i} style={{ border: `1px solid ${c.border}`, borderRadius: 6, overflow: 'hidden' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 14px', background: c.bg }}>
                      <span style={{ fontWeight: 700, fontSize: 13, color: c.text, fontFamily: 'monospace' }}>{r.status}</span>
                      <span style={{ fontSize: 13, color: '#374151' }}>{r.description}</span>
                    </div>
                    {r.body && (
                      <div style={{ padding: '0 14px 12px', background: '#fff' }}>
                        <CodeBlock code={r.body} language="json" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          {endpoint.notes && endpoint.notes.length > 0 && (
            <div style={{ marginTop: 20, padding: '14px 16px', background: '#fffbeb', borderRadius: 6, border: '1px solid #fde68a' }}>
              <div style={{ fontWeight: 600, fontSize: 12, color: '#92400e', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Notes</div>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {endpoint.notes.map((n, i) => (
                  <li key={i} style={{ fontSize: 13, color: '#78350f', lineHeight: 1.6 }}>
                    <NoteText text={n} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#374151', marginBottom: 8 }}>
      {children}
    </div>
  );
}

// Render inline `code` spans in note text
function NoteText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') && p.endsWith('`')
          ? <code key={i} style={{ background: '#fef3c7', color: '#92400e', padding: '0 4px', borderRadius: 3, fontSize: 12 }}>{p.slice(1, -1)}</code>
          : <span key={i}>{p}</span>
      )}
    </>
  );
}
