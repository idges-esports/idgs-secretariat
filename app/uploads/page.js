import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function Uploads() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('uploads').select('id, original_name, mime_type, byte_size, destination, ingested, created_at, member_id').order('created_at', { ascending: false }).limit(100);
  return (
    <Shell active="uploads">
      <div className="page-head"><h1>Uploads Queue</h1></div>
      <table>
        <thead><tr><th>File</th><th>Destination</th><th>Size</th><th>Received</th><th>Status</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(u => (
            <tr key={u.id}><td>{u.original_name}<br /><span style={{ fontSize: 12, color: 'var(--ink-60)' }}>{u.mime_type}</span></td><td><span className="pill">{u.destination || '—'}</span></td><td style={{ fontSize: 13 }}>{u.byte_size ? Math.round(u.byte_size / 1024) + ' KB' : '—'}</td><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{new Date(u.created_at).toLocaleString('en-IN')}</td><td><span className="pill">{u.ingested ? 'Ingested' : 'Queued'}</span></td></tr>
          )) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>Queue is clear.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
