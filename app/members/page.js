import { Shell } from '../../components/Shell';
import { sbServer } from '../../lib/supabase-server';

export default async function Members() {
  const sb = await sbServer();
  const { data: rows } = await sb.from('members').select('id, full_name, email, organisation, tier, status, joined_on').order('created_at', { ascending: false }).limit(100);
  return (
    <Shell active="members">
      <div className="page-head"><h1>Members</h1></div>
      <table>
        <thead><tr><th>Name</th><th>Organisation</th><th>Tier</th><th>Status</th><th>Joined</th></tr></thead>
        <tbody>
          {rows && rows.length > 0 ? rows.map(m => (
            <tr key={m.id}><td>{m.full_name}<br /><span style={{ fontSize: 12, color: 'var(--ink-60)' }}>{m.email}</span></td><td>{m.organisation || '—'}</td><td><span className="pill">{m.tier}</span></td><td><span className="pill">{m.status}</span></td><td style={{ fontSize: 12, color: 'var(--ink-60)' }}>{m.joined_on || '—'}</td></tr>
          )) : (<tr><td colSpan={5} style={{ color: 'var(--ink-60)', textAlign: 'center', padding: 40 }}>No members yet.</td></tr>)}
        </tbody>
      </table>
    </Shell>
  );
}
