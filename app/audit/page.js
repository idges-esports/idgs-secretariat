import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function Audit() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('audit_log').select('id, action, table_name, row_id, at, actor_id').order('at', { ascending: false }).limit(200);
  return (
    <Shell active="audit">
      <div className="page-head"><h1>Audit Log</h1></div>
      <table>
        <thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Table</th><th>Row</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(r => (
            <tr key={r.id}><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{new Date(r.at).toLocaleString('en-IN')}</td><td style={{ fontSize: 12 }}>{r.actor_id?.slice(0,8) || '—'}</td><td><span className="pill">{r.action}</span></td><td>{r.table_name}</td><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{r.row_id}</td></tr>
          )) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>No log entries.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
