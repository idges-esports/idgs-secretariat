import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function Submissions() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('form_submissions').select('id, submitter_email, payload, status, created_at, form_id').order('created_at', { ascending: false }).limit(50);
  const { data: forms } = await sb.from('form_definitions').select('id, slug, title');
  const formMap = Object.fromEntries((forms || []).map(f => [f.id, f]));
  return (
    <Shell active="submissions">
      <div className="page-head"><h1>Submissions</h1></div>
      <table>
        <thead><tr><th>Received</th><th>Form</th><th>From</th><th>Summary</th><th>Status</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(r => {
            const f = formMap[r.form_id];
            const summary = [r.payload?.full_name, r.payload?.organisation, r.payload?.subject].filter(Boolean).join(' · ') || JSON.stringify(r.payload).slice(0, 80);
            return (<tr key={r.id}><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{new Date(r.created_at).toLocaleString('en-IN')}</td><td>{f?.title || r.form_id}</td><td>{r.submitter_email}</td><td>{summary}</td><td><span className="pill">{r.status}</span></td></tr>);
          }) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>No submissions yet.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
