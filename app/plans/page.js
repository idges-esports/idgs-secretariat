import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function Plans() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('plan_items').select('id, title, district, starts_at, venue, status').order('starts_at', { ascending: true });
  return (
    <Shell active="plans">
      <div className="page-head"><h1>Plans</h1></div>
      <table>
        <thead><tr><th>Title</th><th>District</th><th>When</th><th>Where</th><th>Status</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(p => (
            <tr key={p.id}><td>{p.title}</td><td>{p.district ? <span className="pill">{p.district}</span> : '—'}</td><td style={{ fontSize: 13 }}>{p.starts_at ? new Date(p.starts_at).toLocaleString('en-IN') : 'TBC'}</td><td>{p.venue || '—'}</td><td><span className="pill">{p.status}</span></td></tr>
          )) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>No plans.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
