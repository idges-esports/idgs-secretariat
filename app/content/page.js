import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function ContentPages() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('content_pages').select('id, slug, title, district, status, updated_at').order('updated_at', { ascending: false });
  return (
    <Shell active="content">
      <div className="page-head"><h1>Content Pages</h1></div>
      <table>
        <thead><tr><th>Title</th><th>Slug</th><th>District</th><th>Status</th><th>Updated</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(p => (
            <tr key={p.id}><td>{p.title}</td><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>/{p.slug}</td><td>{p.district ? <span className="pill">{p.district}</span> : '—'}</td><td><span className="pill">{p.status}</span></td><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{new Date(p.updated_at).toLocaleDateString('en-IN')}</td></tr>
          )) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>No pages.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
