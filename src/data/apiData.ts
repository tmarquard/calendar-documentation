export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export interface Parameter {
  name: string;
  in: 'path' | 'query' | 'header' | 'body';
  required: boolean;
  type: string;
  description: string;
  example?: string;
}

export interface ResponseExample {
  status: number;
  description: string;
  body?: string;
}

export interface Endpoint {
  id: string;
  method: HttpMethod;
  path: string;
  summary: string;
  description: string;
  group: string;
  parameters?: Parameter[];
  requestBody?: {
    description: string;
    example: string;
  };
  responses: ResponseExample[];
  notes?: string[];
}

export interface EndpointGroup {
  id: string;
  label: string;
  description: string;
  color: string;
}

export const BASE_URL = 'https://termine24api.asego.de';
export const FRONTEND_URL = 'https://termine24.asego.de';
export const EXAMPLE_KALENDER_ID = '11b1892d-edf9-4964-95b6-8481d9c9fbf0';

export const groups: EndpointGroup[] = [
  { id: 'auth', label: 'Authentication', description: 'How requests are authenticated', color: '#6366f1' },
  { id: 'filialen', label: 'Filialen (Branches)', description: 'Branch / location lookup endpoints', color: '#0ea5e9' },
  { id: 'termintypen', label: 'TerminTypen (Appointment Types)', description: 'Retrieve available appointment types', color: '#10b981' },
  { id: 'mitarbeiter', label: 'Mitarbeiter (Employees)', description: 'Look up employees / advisors', color: '#f59e0b' },
  { id: 'freeslots', label: 'FreeSlots (Availability)', description: 'Query month and day availability', color: '#8b5cf6' },
  { id: 'booking', label: 'Booking (Create / Reschedule)', description: 'Create or change appointments', color: '#ef4444' },
  { id: 'termin', label: 'Termin (Appointment Details)', description: 'View, cancel and export appointments', color: '#14b8a6' },
  { id: 'resources', label: 'Static Resources', description: 'Per-calendar CSS, logos and sidebar HTML', color: '#64748b' },
];

export const endpoints: Endpoint[] = [
  // ─── FILIALEN ───────────────────────────────────────────────────────────────
  {
    id: 'get-filialen-baseinfo',
    method: 'GET',
    path: '/api/Filialen/BaseInfo/',
    summary: 'Get branch base info',
    description: 'Returns the base information for the branch/calendar identified by the `KalenderID` request header. This is the first call made on startup.',
    group: 'filialen',
    responses: [
      {
        status: 200,
        description: 'Array of branch objects',
        body: JSON.stringify([{
          Inst: '001',
          Firma: 'audibene GmbH',
          Strasse: 'Schönhauser Allee 53',
          PLZ: '10437',
          Ort: 'Berlin',
          FilialFreitext: null,
          Gruppe: 'audibeneTest',
          Telefon: '',
          Arbeitstage: [1, 2, 3, 4, 5],
          KalenderID: '11b1892d-edf9-4964-95b6-8481d9c9fbf0',
          hatLogo: true,
          Terminlaenge: 15,
          LinkImpressum: null,
          LinkAGB: null,
          LinkEinwilligung: 'https://termine24.asego.de/Einwilligung.html',
          LinkDatenschutz: 'https://termine24.asego.de/Datenschutz.html'
        }], null, 2)
      }
    ],
    notes: [
      '`Arbeitstage` encodes working days as integers: 0=Sunday, 1=Monday … 6=Saturday.',
      '`Terminlaenge` is the calendar slot granularity in minutes (e.g. 15).',
      '`hatLogo` indicates whether a logo image is available at `/res/{KalenderID}/Logo.png`.'
    ]
  },
  {
    id: 'get-filialen-bytermin',
    method: 'GET',
    path: '/api/Filialen/BaseInfoByTermin/{terminUid}',
    summary: 'Get branch info by appointment UID',
    description: 'Resolves branch info from an existing appointment UID. Used when the app is launched with a `?Termin=<uid>` URL parameter and no `KalenderID` is available.',
    group: 'filialen',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'GUID of an existing appointment', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    responses: [{ status: 200, description: 'Branch object (same structure as BaseInfo)' }]
  },
  {
    id: 'get-filialen-bygruppe-info',
    method: 'GET',
    path: '/api/Filialen/BaseInfoByGruppe/{gruppe}',
    summary: 'Get branch info by group name',
    description: 'Resolves branch info from a group/chain name. Used when the app is launched with a `?Gruppe=<name>` URL parameter.',
    group: 'filialen',
    parameters: [
      { name: 'gruppe', in: 'path', required: true, type: 'string', description: 'Group/chain identifier', example: 'audibeneTest' }
    ],
    responses: [{ status: 200, description: 'Branch object (same structure as BaseInfo)' }]
  },
  {
    id: 'get-filialen-bykalenderid',
    method: 'GET',
    path: '/api/Filialen/BaseInfoByKalenderID/{kalenderID}',
    summary: 'Get branch info by KalenderID (path)',
    description: 'Same as BaseInfo but the KalenderID is passed in the path rather than as a header. Used when `?Filialauswahl=true` is set in the URL.',
    group: 'filialen',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID }
    ],
    responses: [{ status: 200, description: 'Branch object (same structure as BaseInfo)' }]
  },
  {
    id: 'get-filialen-bygruppe',
    method: 'GET',
    path: '/api/Filialen/Gruppe/{gruppe}',
    summary: 'List branches in a group',
    description: 'Returns all branches belonging to a group/chain. Supports optional sub-filtering by `kalenderName` and appointment type.',
    group: 'filialen',
    parameters: [
      { name: 'gruppe', in: 'path', required: true, type: 'string', description: 'Group/chain identifier', example: 'audibeneTest' },
      { name: 'kalenderName', in: 'path', required: false, type: 'string', description: 'Optional calendar name sub-filter (append to path)', example: 'Berlin' },
      { name: 'termintyp', in: 'query', required: false, type: 'string (UUID)', description: 'Filter to branches offering this appointment type', example: '6b1350ab-5087-489a-820f-17fb528d5e4a' }
    ],
    responses: [{ status: 200, description: 'Array of branch objects' }],
    notes: ['Full path variant: `/api/Filialen/Gruppe/{gruppe}/{kalenderName}?termintyp={uid}`']
  },
  {
    id: 'get-filialen-bykalender',
    method: 'GET',
    path: '/api/Filialen/KalenderID/{kalenderID}',
    summary: 'List branches by KalenderID',
    description: 'Returns branches associated with a specific calendar UUID. Can be filtered by appointment type.',
    group: 'filialen',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID },
      { name: 'termintyp', in: 'query', required: false, type: 'string (UUID)', description: 'Filter by appointment type UID', example: '6b1350ab-5087-489a-820f-17fb528d5e4a' }
    ],
    responses: [
      {
        status: 200,
        description: 'Array of branch objects',
        body: JSON.stringify([{
          Inst: '001',
          Firma: 'audibene GmbH',
          Strasse: 'Schönhauser Allee 53',
          PLZ: '10437',
          Ort: 'Berlin',
          FilialFreitext: null,
          Gruppe: 'audibeneTest',
          Telefon: '',
          Arbeitstage: [1, 2, 3, 4, 5],
          KalenderID: EXAMPLE_KALENDER_ID,
          hatLogo: true,
          Terminlaenge: 15,
          LinkImpressum: null,
          LinkAGB: null,
          LinkEinwilligung: 'https://termine24.asego.de/Einwilligung.html',
          LinkDatenschutz: 'https://termine24.asego.de/Datenschutz.html'
        }], null, 2)
      }
    ]
  },

  // ─── TERMINTYPEN ────────────────────────────────────────────────────────────
  {
    id: 'get-termintypen',
    method: 'GET',
    path: '/api/TerminTypen',
    summary: 'List all appointment types',
    description: 'Returns all appointment types configured for the calendar identified by the `KalenderID` header. The `uid` from each item is used as `TerminTypUid` in all subsequent availability and booking calls.',
    group: 'termintypen',
    responses: [
      {
        status: 200,
        description: 'Array of appointment type objects',
        body: JSON.stringify([
          { uid: '6b1350ab-5087-489a-820f-17fb528d5e4a', Bezeichnung: 'Abschlusstermin', Gruppe: null, Beschreibung: '', Dauer: '00:45:00' },
          { uid: 'f38ef756-b3ad-4063-be92-a0013baf1ce1', Bezeichnung: 'Ersttermin', Gruppe: null, Beschreibung: '', Dauer: '01:00:00' }
        ], null, 2)
      }
    ],
    notes: [
      '`Dauer` is the appointment duration in `HH:MM:SS` format.',
      '`Gruppe` is an optional label for grouping types in the UI (null or string).',
      'The frontend URL parameter `?TerminGruppe=` can filter the displayed list by group name.'
    ]
  },

  // ─── MITARBEITER ────────────────────────────────────────────────────────────
  {
    id: 'get-mitarbeiter',
    method: 'GET',
    path: '/api/Mitarbeiter',
    summary: 'List all employees',
    description: 'Returns all employees/advisors configured for this calendar.',
    group: 'mitarbeiter',
    responses: [
      {
        status: 200,
        description: 'Array of employee objects',
        body: JSON.stringify([{ uid: '6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd', Name: 'Thorsten Marquard' }], null, 2)
      }
    ]
  },
  {
    id: 'get-mitarbeiter-bytype',
    method: 'GET',
    path: '/api/Mitarbeiter/{terminTypUid}',
    summary: 'List employees by appointment type',
    description: 'Returns only employees who are qualified to handle the specified appointment type. The `uid` from the response is used as `maUid` in availability queries.',
    group: 'mitarbeiter',
    parameters: [
      { name: 'terminTypUid', in: 'path', required: true, type: 'string (UUID)', description: 'UID of the appointment type', example: '6b1350ab-5087-489a-820f-17fb528d5e4a' }
    ],
    responses: [
      {
        status: 200,
        description: 'Filtered array of employee objects',
        body: JSON.stringify([{ uid: '6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd', Name: 'Thorsten Marquard' }], null, 2)
      }
    ]
  },

  // ─── FREESLOTS ──────────────────────────────────────────────────────────────
  {
    id: 'post-nextfreeslot',
    method: 'POST',
    path: '/api/FreeSlots/NextFreeSlot',
    summary: 'Find next available slot date',
    description: 'Searches forward from a given date and returns the next date that has at least one free slot for the specified appointment type. Used to auto-advance the calendar to the nearest bookable date.',
    group: 'freeslots',
    requestBody: {
      description: 'Search parameters',
      example: JSON.stringify({ TerminTypUid: '6b1350ab-5087-489a-820f-17fb528d5e4a', Startdate: '2026-02-19', StartWithFirstDayOfMonth: false }, null, 2)
    },
    responses: [
      {
        status: 200,
        description: 'Next free slot info',
        body: JSON.stringify({ NextFreeSlotDate: '2026-02-20T09:00:00+00:00', MaxDate: '2026-03-05T00:00:00Z' }, null, 2)
      },
      { status: 404, description: 'No free slot found within the search window. `MaxDate` in the response indicates how far the search went; the UI offers an "extend search" option.' }
    ],
    notes: [
      '`StartWithFirstDayOfMonth: true` searches from the 1st of the month containing `Startdate`.',
      '`MaxDate` is the furthest date searched — returned even on 404 to allow extending the search range.'
    ]
  },
  {
    id: 'get-days-with-freeslots',
    method: 'GET',
    path: '/api/FreeSlots/DaysWithFreeSlots/{terminTypUid}/{year}/{month}/{maUid}',
    summary: 'Get days with free slots (month view)',
    description: 'Returns an array of day-of-month integers that have at least one free slot. Used to highlight available days in the calendar picker. The app pre-loads three months (previous, current, next) simultaneously.',
    group: 'freeslots',
    parameters: [
      { name: 'terminTypUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment type UID', example: '6b1350ab-5087-489a-820f-17fb528d5e4a' },
      { name: 'year', in: 'path', required: true, type: 'integer', description: '4-digit year', example: '2026' },
      { name: 'month', in: 'path', required: true, type: 'integer (1-12)', description: 'Month number', example: '2' },
      { name: 'maUid', in: 'path', required: true, type: 'string (UUID) | "null"', description: 'Employee UID, or the literal string "null" for any employee', example: '6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd' }
    ],
    responses: [
      {
        status: 200,
        description: 'Array of day numbers that have free slots',
        body: JSON.stringify([20, 23, 24, 25, 26, 27], null, 2)
      }
    ],
    notes: [
      'Results are cached client-side per `terminTypUid_year_month_maUid` key.',
      'Pass the literal string `"null"` (not JSON null) as `maUid` to query availability across all employees.'
    ]
  },
  {
    id: 'get-freeslots-day',
    method: 'GET',
    path: '/api/FreeSlots/Day/{terminTypUid}/{year}/{month}/{day}/{maUid}',
    summary: 'Get free time slots for a specific day',
    description: 'Returns all available time slots for a specific date. Each slot includes the start time and the list of employee UIDs available at that time.',
    group: 'freeslots',
    parameters: [
      { name: 'terminTypUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment type UID', example: '6b1350ab-5087-489a-820f-17fb528d5e4a' },
      { name: 'year', in: 'path', required: true, type: 'integer', description: '4-digit year', example: '2026' },
      { name: 'month', in: 'path', required: true, type: 'integer (1-12)', description: 'Month number', example: '2' },
      { name: 'day', in: 'path', required: true, type: 'integer', description: 'Day of month', example: '20' },
      { name: 'maUid', in: 'path', required: true, type: 'string (UUID) | "null"', description: 'Employee UID, or literal "null" for any employee', example: 'null' }
    ],
    responses: [
      {
        status: 200,
        description: 'Array of available time slots',
        body: JSON.stringify([
          { Time: '09:00:00', Ma: ['6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'] },
          { Time: '09:15:00', Ma: ['6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'] },
          { Time: '09:30:00', Ma: ['6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'] },
          { Time: '10:15:00', Ma: ['6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'] }
        ], null, 2)
      }
    ],
    notes: [
      '`Time` is in `HH:MM:SS` format — combine with the requested date to form a full ISO datetime for booking.',
      '`Ma` is an array of employee UIDs available at that time slot — cross-reference with the `/api/Mitarbeiter` response.'
    ]
  },

  // ─── BOOKING ────────────────────────────────────────────────────────────────
  {
    id: 'post-booking-complete',
    method: 'POST',
    path: '/api/Booking/Complete',
    summary: 'Create a new appointment',
    description: 'Books a new appointment. Requires both appointment details and customer contact information. Returns the new appointment UID on success.',
    group: 'booking',
    requestBody: {
      description: 'Booking payload with appointment and customer data',
      example: JSON.stringify({
        Termin: {
          TypUid: '6b1350ab-5087-489a-820f-17fb528d5e4a',
          DateTime: '2026-02-20T09:00:00',
          MitarbeiterUid: '6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'
        },
        Kunde: {
          Anrede: 'Herr',
          Vorname: 'Max',
          Nachname: 'Mustermann',
          Email: 'max@example.com',
          Telefon: '01234567890'
        },
        Wunsch: 'Optional notes from customer',
        KundenUid: null,
        Serviceplan: null,
        q: null
      }, null, 2)
    },
    responses: [
      { status: 200, description: 'Booking UID string — the UUID of the newly created appointment', body: '"a1b2c3d4-e5f6-7890-abcd-ef1234567890"' },
      { status: 400, description: 'Time slot no longer available: "Der ausgewählte Terminzeitraum steht nun leider nicht mehr zur Verfügung, bitte gehen Sie zurück und wählen einen anderen aus."' }
    ],
    notes: [
      '`Kunde.Anrede` accepts: `"Herr"`, `"Frau"`, or `"Divers"`.',
      '`Termin.MitarbeiterUid` may be `null` to accept any available employee.',
      '`KundenUid` — pre-existing customer GUID for CRM-linked bookings (skips contact form).',
      '`Serviceplan` — populated from the `?s=` URL parameter (encoded serviceplan+date).',
      '`q` — arbitrary value passed through from the `?q=` URL parameter.'
    ]
  },
  {
    id: 'post-booking-changedate',
    method: 'POST',
    path: '/api/Booking/CompleteChangeDate/{oldTerminUid}',
    summary: 'Reschedule an existing appointment',
    description: 'Moves an existing appointment to a new date/time. Customer data is not required since the customer record already exists.',
    group: 'booking',
    parameters: [
      { name: 'oldTerminUid', in: 'path', required: true, type: 'string (UUID)', description: 'GUID of the appointment to reschedule', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    requestBody: {
      description: 'New appointment time only',
      example: JSON.stringify({
        Termin: {
          TypUid: '6b1350ab-5087-489a-820f-17fb528d5e4a',
          DateTime: '2026-02-25T10:00:00',
          MitarbeiterUid: '6f63cdd5-7bd9-4bc6-86dc-779c6fba13cd'
        }
      }, null, 2)
    },
    responses: [
      { status: 200, description: 'New appointment UID string' },
      { status: 400, description: 'Time slot no longer available' }
    ]
  },

  // ─── TERMIN ─────────────────────────────────────────────────────────────────
  {
    id: 'get-termin',
    method: 'GET',
    path: '/api/Termin/{terminUid}',
    summary: 'Get appointment details',
    description: 'Returns full details of a specific appointment, including status, branch info, and time. Used on the confirmation page and when viewing an existing appointment.',
    group: 'termin',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment GUID', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    responses: [
      {
        status: 200,
        description: 'Appointment details object',
        body: JSON.stringify({
          uid: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
          TypUid: '6b1350ab-5087-489a-820f-17fb528d5e4a',
          StartTime: '2026-02-20T09:00:00',
          EndeTime: '2026-02-20T09:45:00',
          TypTx: 'Abschlusstermin',
          Status: 5,
          StatusText: 'Ihr Termin wurde bestätigt.',
          TerminInfo: null,
          Filiale: {
            KalenderID: EXAMPLE_KALENDER_ID,
            Firma: 'audibene GmbH',
            Strasse: 'Schönhauser Allee 53',
            PLZ: '10437',
            Ort: 'Berlin',
            Telefon: ''
          }
        }, null, 2)
      },
      { status: 404, description: 'Appointment not found' }
    ],
    notes: [
      'Status codes: `0` or `5` = confirmed/active (shown in green); `3` or `4` = cancelled/error (shown in red).'
    ]
  },
  {
    id: 'post-termin-cancel',
    method: 'POST',
    path: '/api/Termin/{terminUid}/Cancel',
    summary: 'Cancel an appointment',
    description: 'Cancels the specified appointment. No request body is required. After cancellation, the client reloads the appointment details.',
    group: 'termin',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment GUID to cancel', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    responses: [
      { status: 200, description: 'Cancellation confirmed' }
    ]
  },
  {
    id: 'get-termin-ics',
    method: 'GET',
    path: '/api/Termin/{terminUid}/ics',
    summary: 'Download ICS calendar file',
    description: 'Returns an ICS (iCalendar) file for the appointment, compatible with Apple Calendar and Outlook desktop. No `KalenderID` header is required — this is a direct download link.',
    group: 'termin',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment GUID', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    responses: [
      { status: 200, description: 'ICS file download (Content-Type: text/calendar)' }
    ]
  },
  {
    id: 'get-termin-qr',
    method: 'GET',
    path: '/api/Termin/{terminUid}/QR',
    summary: 'Get QR code image for appointment',
    description: 'Returns a PNG image containing a QR code for the appointment. Displayed on the confirmation page.',
    group: 'termin',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment GUID', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' }
    ],
    responses: [
      { status: 200, description: 'PNG image (Content-Type: image/png)' }
    ]
  },
  {
    id: 'get-termin-ext',
    method: 'GET',
    path: '/api/Termin/{terminUid}/ext/{provider}',
    summary: 'Add to external calendar (redirect)',
    description: 'Redirects to the specified external calendar service with the appointment details pre-filled.',
    group: 'termin',
    parameters: [
      { name: 'terminUid', in: 'path', required: true, type: 'string (UUID)', description: 'Appointment GUID', example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890' },
      { name: 'provider', in: 'path', required: true, type: 'enum', description: 'Calendar provider: `Google`, `Yahoo`, or `Owa` (Outlook Web Access)', example: 'Google' }
    ],
    responses: [
      { status: 302, description: 'Redirect to external calendar add-event URL' }
    ]
  },

  // ─── STATIC RESOURCES ───────────────────────────────────────────────────────
  {
    id: 'get-res-style',
    method: 'GET',
    path: '/res/{kalenderID}/style.css',
    summary: 'Per-calendar custom CSS',
    description: 'Optional CSS file for per-calendar UI customization. Served from the API server.',
    group: 'resources',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID }
    ],
    responses: [{ status: 200, description: 'CSS file' }, { status: 404, description: 'No custom CSS for this calendar' }]
  },
  {
    id: 'get-res-logo',
    method: 'GET',
    path: '/res/{kalenderID}/Logo.png',
    summary: 'Per-calendar logo image',
    description: 'Returns the branch/company logo PNG. The `hatLogo` field in the BaseInfo response indicates whether this file exists.',
    group: 'resources',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID }
    ],
    responses: [{ status: 200, description: 'PNG image' }, { status: 404, description: 'No logo configured' }]
  },
  {
    id: 'get-res-side',
    method: 'GET',
    path: '/res/{kalenderID}/side.html',
    summary: 'Per-calendar sidebar HTML',
    description: 'HTML snippet injected into the left sidebar. Typically contains branch address and promotional content.',
    group: 'resources',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID }
    ],
    responses: [{ status: 200, description: 'HTML snippet' }]
  },
  {
    id: 'get-res-script',
    method: 'GET',
    path: '/res/{kalenderID}/script.js',
    summary: 'Per-calendar custom JavaScript',
    description: 'Optional JavaScript file for per-calendar behaviour overrides.',
    group: 'resources',
    parameters: [
      { name: 'kalenderID', in: 'path', required: true, type: 'string (UUID)', description: 'Calendar UUID', example: EXAMPLE_KALENDER_ID }
    ],
    responses: [{ status: 200, description: 'JavaScript file' }, { status: 404, description: 'No custom JS for this calendar' }]
  },
  {
    id: 'get-res-gruppe-style',
    method: 'GET',
    path: '/res/{gruppe}/styleGruppe.css',
    summary: 'Per-group custom CSS',
    description: 'Optional CSS file applied to all calendars within a group/chain.',
    group: 'resources',
    parameters: [
      { name: 'gruppe', in: 'path', required: true, type: 'string', description: 'Group/chain identifier', example: 'audibeneTest' }
    ],
    responses: [{ status: 200, description: 'CSS file' }, { status: 404, description: 'No group CSS' }]
  },
  {
    id: 'get-res-gruppe-script',
    method: 'GET',
    path: '/res/{gruppe}/scriptGruppe.js',
    summary: 'Per-group custom JavaScript',
    description: 'Optional JavaScript file applied to all calendars within a group/chain.',
    group: 'resources',
    parameters: [
      { name: 'gruppe', in: 'path', required: true, type: 'string', description: 'Group/chain identifier', example: 'audibeneTest' }
    ],
    responses: [{ status: 200, description: 'JavaScript file' }, { status: 404, description: 'No group JS' }]
  }
];

export const urlParams = [
  { name: 'KalenderID', description: 'Calendar UUID — sets the auth header for all API requests', example: EXAMPLE_KALENDER_ID },
  { name: 'Gruppe', description: 'Group/chain name — triggers branch-selection mode without a KalenderID', example: 'audibeneTest' },
  { name: 'KalenderName', description: 'Sub-filter within a group for narrowing branch selection', example: 'Berlin' },
  { name: 'Filialauswahl', description: 'Set to `true` to show branch selection UI for a known KalenderID', example: 'true' },
  { name: 'Termin', description: 'Opens a specific existing appointment by UID', example: 'a1b2c3d4-...' },
  { name: 'typ', description: 'Pre-selects an appointment type by UID', example: '6b1350ab-...' },
  { name: 'ma', description: 'Pre-selects an employee (Mitarbeiter) by UID', example: '6f63cdd5-...' },
  { name: 'K', description: 'Customer GUID for CRM-linked bookings — skips the contact form', example: 'cust-uuid-...' },
  { name: 'anrede', description: 'Pre-fills salutation in the contact form', example: 'Herr' },
  { name: 'vorname', description: 'Pre-fills first name', example: 'Max' },
  { name: 'nachname', description: 'Pre-fills last name', example: 'Mustermann' },
  { name: 'email', description: 'Pre-fills email address', example: 'max@example.com' },
  { name: 'handy', description: 'Pre-fills phone number', example: '+4912345678' },
  { name: 'bemerkung', description: 'Pre-fills customer notes/wishes', example: 'Morning preferred' },
  { name: 'skip', description: 'Set to `false` to force showing the contact form even when data is pre-filled', example: 'false' },
  { name: 'q', description: 'Arbitrary value passed through to the booking API `q` field', example: 'campaign_42' },
  { name: 's', description: 'Encoded serviceplan + date string', example: 'base64encoded...' },
  { name: 'date', description: 'Pre-selects a specific date in the calendar', example: '2026-02-20' },
  { name: 'TerminGruppe', description: 'Filters the appointment type list to a specific group name', example: 'Premium' },
];
