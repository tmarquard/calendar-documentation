import { BASE_URL, EXAMPLE_KALENDER_ID } from '../data/apiData';
import CodeBlock from './CodeBlock';

export default function AuthPage() {
  return (
    <div>
      <PageTitle>Authentication</PageTitle>

      <InfoBox>
        All API requests to <code>{BASE_URL}</code> must include a custom <code>KalenderID</code> HTTP header
        containing the UUID of the target calendar. This header acts as the primary identifier and implicitly
        authenticates the request to the correct tenant.
      </InfoBox>

      <Section title="Required Header">
        <CodeBlock language="http" code={`KalenderID: ${EXAMPLE_KALENDER_ID}\nContent-Type: application/json`} />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, marginTop: 12 }}>
          <thead>
            <tr style={{ background: '#f1f5f9' }}>
              {['Header', 'Value', 'Required', 'Description'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', border: '1px solid #e2e8f0', color: '#374151', fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}><code style={{ color: '#7c3aed' }}>KalenderID</code></td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}><code>string (UUID)</code></td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', textAlign: 'center', color: '#dc2626', fontWeight: 700 }}>✓</td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#475569' }}>The UUID identifying the calendar/branch. Obtained from the <code>?KalenderID=</code> URL parameter.</td>
            </tr>
            <tr>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}><code style={{ color: '#7c3aed' }}>Content-Type</code></td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0' }}><code>application/json</code></td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', textAlign: 'center', color: '#dc2626', fontWeight: 700 }}>✓ (POST)</td>
              <td style={{ padding: '8px 12px', border: '1px solid #e2e8f0', color: '#475569' }}>Required for all POST requests with a JSON body.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section title="How the Client Sets the Header">
        <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, margin: '0 0 10px' }}>
          The frontend JavaScript (in <code>scripts/libs/http.js</code>) injects the header automatically via a jQuery
          <code>beforeSend</code> hook. Every AJAX request goes through this wrapper:
        </p>
        <CodeBlock language="javascript" code={`// From scripts/libs/http.js\n$.ajaxSetup({\n  beforeSend: function(xhr) {\n    xhr.setRequestHeader("KalenderID", http.KalenderID);\n    xhr.setRequestHeader("Content-Type", "application/json");\n  }\n});`} />
      </Section>

      <Section title="Error Response Header">
        <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, margin: '0 0 10px' }}>
          On 4xx/5xx responses, the API may return an <code>Otb-Failcode</code> response header containing a
          comma-separated list of structured error codes. The client reads this header to display specific error messages.
        </p>
        <CodeBlock language="http" code={`HTTP/1.1 400 Bad Request\nOtb-Failcode: SLOT_TAKEN,VALIDATION_ERROR\nContent-Type: application/json`} />
      </Section>

      <Section title="Exceptions (No Header Required)">
        <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, margin: '0 0 10px' }}>
          The following endpoints do <strong>not</strong> require the <code>KalenderID</code> header:
        </p>
        <ul style={{ fontSize: 14, color: '#475569', lineHeight: 2, paddingLeft: 20 }}>
          <li><code>/api/Termin/&#123;uid&#125;/ics</code> — direct ICS file download link</li>
          <li><code>/api/Termin/&#123;uid&#125;/QR</code> — QR code image</li>
          <li><code>/api/Termin/&#123;uid&#125;/ext/&#123;provider&#125;</code> — external calendar redirects</li>
          <li><code>/api/Filialen/BaseInfoByTermin/&#123;uid&#125;</code> — startup lookup by appointment UID</li>
          <li><code>/api/Filialen/BaseInfoByGruppe/&#123;gruppe&#125;</code> — startup lookup by group name</li>
          <li><code>/api/Filialen/BaseInfoByKalenderID/&#123;id&#125;</code> — KalenderID in path</li>
        </ul>
      </Section>

      <Section title="Example — Full curl Request">
        <CodeBlock language="bash" code={`# List appointment types\ncurl -s \\\n  -H "KalenderID: ${EXAMPLE_KALENDER_ID}" \\\n  -H "Content-Type: application/json" \\\n  "${BASE_URL}/api/TerminTypen"\n\n# Create a booking\ncurl -s -X POST \\\n  -H "KalenderID: ${EXAMPLE_KALENDER_ID}" \\\n  -H "Content-Type: application/json" \\\n  -d '{"Termin":{"TypUid":"6b1350ab-5087-489a-820f-17fb528d5e4a","DateTime":"2026-02-20T09:00:00","MitarbeiterUid":null},"Kunde":{"Anrede":"Herr","Vorname":"Max","Nachname":"Mustermann","Email":"max@example.com","Telefon":""},"Wunsch":null,"KundenUid":null,"Serviceplan":null,"q":null}' \\\n  "${BASE_URL}/api/Booking/Complete"`} />
      </Section>
    </div>
  );
}

function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 20px' }}>{children}</h1>;
}

function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 8, padding: '14px 18px', marginBottom: 24, fontSize: 14, color: '#1e40af', lineHeight: 1.7 }}>
      {children}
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
