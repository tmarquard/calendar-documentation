import { urlParams, FRONTEND_URL, EXAMPLE_KALENDER_ID } from '../data/apiData';
import CodeBlock from './CodeBlock';

export default function UrlParamsPage() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>URL Parameters</h1>
      <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 24px', lineHeight: 1.7 }}>
        The Termine24 frontend application reads these query parameters from the browser URL on startup.
        They control which calendar is shown, pre-fill form fields, and configure the booking flow.
      </p>

      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#374151', marginBottom: 8 }}>
          Example URLs
        </div>
        <CodeBlock language="text" code={`# Basic calendar\n${FRONTEND_URL}/?KalenderID=${EXAMPLE_KALENDER_ID}\n\n# Pre-select appointment type\n${FRONTEND_URL}/?KalenderID=${EXAMPLE_KALENDER_ID}&typ=6b1350ab-5087-489a-820f-17fb528d5e4a\n\n# Pre-fill customer data (skip form)\n${FRONTEND_URL}/?KalenderID=${EXAMPLE_KALENDER_ID}&anrede=Herr&vorname=Max&nachname=Mustermann&email=max@example.com\n\n# Group/chain branch selection\n${FRONTEND_URL}/?Gruppe=audibeneTest\n\n# Open existing appointment\n${FRONTEND_URL}/?Termin=a1b2c3d4-e5f6-7890-abcd-ef1234567890`} />
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            {['Parameter', 'Description', 'Example Value'].map(h => (
              <th key={h} style={{ padding: '10px 14px', textAlign: 'left', border: '1px solid #e2e8f0', fontWeight: 600, color: '#374151' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {urlParams.map((p, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? '#fff' : '#f8fafc' }}>
              <td style={{ padding: '10px 14px', border: '1px solid #e2e8f0', verticalAlign: 'top' }}>
                <code style={{ color: '#7c3aed', fontWeight: 700, fontSize: 13 }}>{p.name}</code>
              </td>
              <td style={{ padding: '10px 14px', border: '1px solid #e2e8f0', color: '#475569', lineHeight: 1.6, verticalAlign: 'top' }}>
                <InlineCode text={p.description} />
              </td>
              <td style={{ padding: '10px 14px', border: '1px solid #e2e8f0', verticalAlign: 'top' }}>
                <code style={{ color: '#64748b', fontSize: 12 }}>{p.example}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function InlineCode({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') && p.endsWith('`')
          ? <code key={i} style={{ background: '#f1f5f9', color: '#1e293b', padding: '1px 5px', borderRadius: 3, fontSize: 12 }}>{p.slice(1, -1)}</code>
          : <span key={i}>{p}</span>
      )}
    </>
  );
}
