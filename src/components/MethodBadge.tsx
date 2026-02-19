import type { HttpMethod } from '../data/apiData';

const colors: Record<HttpMethod, { bg: string; text: string; border: string }> = {
  GET:    { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  POST:   { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
  PUT:    { bg: '#fef9c3', text: '#854d0e', border: '#fde047' },
  PATCH:  { bg: '#ffedd5', text: '#9a3412', border: '#fdba74' },
  DELETE: { bg: '#fee2e2', text: '#b91c1c', border: '#fca5a5' },
};

export default function MethodBadge({ method }: { method: HttpMethod }) {
  const c = colors[method];
  return (
    <span style={{
      display: 'inline-block',
      padding: '2px 10px',
      borderRadius: 4,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '0.05em',
      backgroundColor: c.bg,
      color: c.text,
      border: `1px solid ${c.border}`,
      minWidth: 56,
      textAlign: 'center',
      fontFamily: 'monospace',
    }}>
      {method}
    </span>
  );
}
