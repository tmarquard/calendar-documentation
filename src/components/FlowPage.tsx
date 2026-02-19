import { BASE_URL } from '../data/apiData';
import CodeBlock from './CodeBlock';

const steps = [
  {
    num: 1,
    title: 'Initialize — read URL parameter',
    color: '#6366f1',
    description: 'The frontend reads the `KalenderID` query parameter from the browser URL and stores it. All subsequent API calls use this value as the `KalenderID` request header.',
    code: '// URL: https://termine24.asego.de/?KalenderID=11b1892d-...\nconst kalenderID = new URLSearchParams(location.search).get("KalenderID");',
    language: 'javascript',
  },
  {
    num: 2,
    title: 'Load branch info',
    color: '#0ea5e9',
    description: 'Fetch branch/company details to populate the sidebar, logo, working hours, and legal links.',
    code: `GET ${BASE_URL}/api/Filialen/BaseInfo/\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0`,
    language: 'http',
  },
  {
    num: 3,
    title: 'Load appointment types',
    color: '#10b981',
    description: 'Fetch all available appointment types. The customer selects one, and its `uid` drives all subsequent availability queries.',
    code: `GET ${BASE_URL}/api/TerminTypen\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// Response:\n[\n  { "uid": "6b1350ab-...", "Bezeichnung": "Abschlusstermin", "Dauer": "00:45:00" },\n  { "uid": "f38ef756-...", "Bezeichnung": "Ersttermin", "Dauer": "01:00:00" }\n]`,
    language: 'http',
  },
  {
    num: 4,
    title: 'Load employees for selected type',
    color: '#f59e0b',
    description: 'Once a type is selected, fetch employees qualified for that type. If the customer wants a specific employee, their `uid` filters availability results.',
    code: `GET ${BASE_URL}/api/Mitarbeiter/{terminTypUid}\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// Response:\n[{ "uid": "6f63cdd5-...", "Name": "Thorsten Marquard" }]`,
    language: 'http',
  },
  {
    num: 5,
    title: 'Find next available date',
    color: '#8b5cf6',
    description: 'Auto-navigate the calendar to the nearest date with a free slot. The `StartWithFirstDayOfMonth` flag can be used to search from the start of a month.',
    code: `POST ${BASE_URL}/api/FreeSlots/NextFreeSlot\nContent-Type: application/json\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n{\n  "TerminTypUid": "6b1350ab-...",\n  "Startdate": "2026-02-19",\n  "StartWithFirstDayOfMonth": false\n}\n\n// Response:\n{ "NextFreeSlotDate": "2026-02-20T09:00:00+00:00", "MaxDate": "2026-03-05T00:00:00Z" }`,
    language: 'http',
  },
  {
    num: 6,
    title: 'Load month availability (calendar view)',
    color: '#8b5cf6',
    description: 'Load three months (previous, current, next) in parallel to highlight available days in the calendar widget. Use the literal string "null" as maUid for any employee.',
    code: `GET ${BASE_URL}/api/FreeSlots/DaysWithFreeSlots/{terminTypUid}/{year}/{month}/{maUid}\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// Example for February 2026:\n// GET /api/FreeSlots/DaysWithFreeSlots/6b1350ab-.../2026/2/null\n\n// Response:\n[20, 23, 24, 25, 26, 27]`,
    language: 'http',
  },
  {
    num: 7,
    title: 'Load time slots for selected day',
    color: '#8b5cf6',
    description: 'When the customer clicks a highlighted day, fetch all available time slots. Each slot lists which employees are available.',
    code: `GET ${BASE_URL}/api/FreeSlots/Day/{terminTypUid}/{year}/{month}/{day}/{maUid}\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// Response:\n[\n  { "Time": "09:00:00", "Ma": ["6f63cdd5-..."] },\n  { "Time": "09:15:00", "Ma": ["6f63cdd5-..."] },\n  { "Time": "09:30:00", "Ma": ["6f63cdd5-..."] }\n]`,
    language: 'http',
  },
  {
    num: 8,
    title: 'Collect customer data & submit booking',
    color: '#ef4444',
    description: 'The customer fills out the contact form (or data is pre-filled via URL parameters). The booking is submitted with full appointment and customer details.',
    code: `POST ${BASE_URL}/api/Booking/Complete\nContent-Type: application/json\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n{\n  "Termin": {\n    "TypUid": "6b1350ab-...",\n    "DateTime": "2026-02-20T09:00:00",\n    "MitarbeiterUid": "6f63cdd5-..."\n  },\n  "Kunde": {\n    "Anrede": "Herr",\n    "Vorname": "Max",\n    "Nachname": "Mustermann",\n    "Email": "max@example.com",\n    "Telefon": "01234567890"\n  },\n  "Wunsch": null,\n  "KundenUid": null,\n  "Serviceplan": null,\n  "q": null\n}\n\n// Response: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"`,
    language: 'http',
  },
  {
    num: 9,
    title: 'Show confirmation',
    color: '#14b8a6',
    description: 'Load the created appointment details and show the confirmation page with cancel, ICS download, and external calendar links.',
    code: `GET ${BASE_URL}/api/Termin/{terminUid}\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// Confirmation page also provides:\n// ICS download:  GET /api/Termin/{uid}/ics\n// QR code:       GET /api/Termin/{uid}/QR\n// Google Cal:    GET /api/Termin/{uid}/ext/Google\n// Yahoo Cal:     GET /api/Termin/{uid}/ext/Yahoo\n// Outlook Web:   GET /api/Termin/{uid}/ext/Owa`,
    language: 'http',
  },
];

export default function FlowPage() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: '0 0 8px' }}>Booking Flow</h1>
      <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 28px', lineHeight: 1.7 }}>
        The complete end-to-end sequence of API calls that the Termine24 frontend makes when a customer books an appointment.
      </p>

      <div style={{ position: 'relative' }}>
        {/* Vertical connector line */}
        <div style={{ position: 'absolute', left: 19, top: 20, bottom: 20, width: 2, background: '#e2e8f0', zIndex: 0 }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {steps.map((step, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 20, position: 'relative', zIndex: 1, marginBottom: 24 }}>
              {/* Circle */}
              <div style={{
                width: 40, height: 40, borderRadius: '50%', flexShrink: 0,
                background: step.color, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontWeight: 800, fontSize: 14, boxShadow: `0 0 0 4px #fff`,
              }}>
                {step.num}
              </div>
              {/* Content */}
              <div style={{ flex: 1, paddingTop: 8 }}>
                <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 700, color: '#1e293b' }}>{step.title}</h3>
                <p style={{ margin: '0 0 10px', fontSize: 13, color: '#64748b', lineHeight: 1.6 }}>{step.description}</p>
                <CodeBlock code={step.code} language={step.language} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional cancel flow */}
      <div style={{ marginTop: 8, padding: '20px 24px', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8 }}>
        <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#991b1b' }}>Cancel Flow</h3>
        <p style={{ fontSize: 13, color: '#7f1d1d', margin: '0 0 10px', lineHeight: 1.6 }}>
          From the confirmation/appointment detail page, the customer can cancel their appointment:
        </p>
        <CodeBlock language="http" code={`POST ${BASE_URL}/api/Termin/{terminUid}/Cancel\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n// No request body required\n// After cancel, client re-fetches GET /api/Termin/{uid} to show updated status`} />
      </div>

      {/* Reschedule flow */}
      <div style={{ marginTop: 16, padding: '20px 24px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 8 }}>
        <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#9a3412' }}>Reschedule Flow</h3>
        <p style={{ fontSize: 13, color: '#7c2d12', margin: '0 0 10px', lineHeight: 1.6 }}>
          Repeat steps 5–7 to select a new time, then submit with the old appointment UID:
        </p>
        <CodeBlock language="http" code={`POST ${BASE_URL}/api/Booking/CompleteChangeDate/{oldTerminUid}\nContent-Type: application/json\nKalenderID: 11b1892d-edf9-4964-95b6-8481d9c9fbf0\n\n{\n  "Termin": {\n    "TypUid": "6b1350ab-...",\n    "DateTime": "2026-02-25T10:00:00",\n    "MitarbeiterUid": "6f63cdd5-..."\n  }\n}\n\n// Response: new appointment UID string`} />
      </div>
    </div>
  );
}
