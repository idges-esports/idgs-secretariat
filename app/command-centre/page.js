import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function CommandCentre() {
  const sb = await sbServer();
  const [{ count: pending }, { count: members }, { count: pages }, { count: upcoming }] = await Promise.all([
    sb.from('form_submissions').select('id', { count: 'exact', head: true }).eq('status', 'received'),
    sb.from('members').select('id', { count: 'exact', head: true }).eq('status', 'active'),
    sb.from('content_pages').select('id', { count: 'exact', head: true }).eq('status', 'published'),
    sb.from('plan_items').select('id', { count: 'exact', head: true }).gte('starts_at', new Date().toISOString()),
  ]);
  return (
    <Shell active="command-centre">
      <div className="page-head"><h1>Command Centre</h1></div>
      <div className="kpi-row">
        <div className="kpi"><div className="label">Pending Submissions</div><div className="value">{pending || 0}</div></div>
        <div className="kpi"><div className="label">Active Members</div><div className="value">{members || 0}</div></div>
        <div className="kpi"><div className="label">Published Pages</div><div className="value">{pages || 0}</div></div>
        <div className="kpi"><div className="label">Upcoming Items</div><div className="value">{upcoming || 0}</div></div>
      </div>
      <div className="card"><h2>Analytics</h2><p style={{ color: 'var(--ink-60)', fontSize: 14, marginTop: 10 }}>Google Cloud Analytics will feed this view. Site-wide signals, members-area signals and secretariat usage appear here once the pipeline is connected.</p></div>
    </Shell>
  );
}
