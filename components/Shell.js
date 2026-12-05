import Link from 'next/link';
import { sbServer } from '../lib/supabase-server';
import { redirect } from 'next/navigation';

async function requireSecretary() {
  const sb = await sbServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/signin');
  const { data: member } = await sb.from('members').select('id').eq('user_id', user.id).maybeSingle();
  if (!member) return { denied: 'no-member-record', user, sb };
  const { data: roles } = await sb.from('member_roles').select('role').eq('member_id', member.id);
  const allowed = roles?.some(r => ['secretary','admin','superadmin'].includes(r.role));
  if (!allowed) return { denied: 'no-role', user, sb, member };
  return { user, sb, member, roles };
}

export async function Shell({ active, children }) {
  const ctx = await requireSecretary();
  if (ctx.denied) {
    return (<main><div className="denied"><h1>Access Pending</h1><p>Your account {ctx.user.email} is signed in but has no Secretariat role yet. Ask a current admin to add you.</p><Link href="/signin" className="btn-ghost">Sign Out</Link></div></main>);
  }

  const sb = ctx.sb;
  const [subs, members, plans, uploads] = await Promise.all([
    sb.from('form_submissions').select('id', { count: 'exact', head: true }).eq('status', 'received'),
    sb.from('members').select('id', { count: 'exact', head: true }),
    sb.from('plan_items').select('id', { count: 'exact', head: true }),
    sb.from('uploads').select('id', { count: 'exact', head: true }).eq('ingested', false),
  ]);

  const nav = [
    { id: 'command-centre', label: 'Command Centre', count: null },
    { id: 'submissions',    label: 'Submissions',    count: subs.count },
    { id: 'members',        label: 'Members',        count: members.count },
    { id: 'content',        label: 'Content Pages',  count: null },
    { id: 'plans',          label: 'Plans',          count: plans.count },
    { id: 'uploads',        label: 'Uploads Queue',  count: uploads.count },
    { id: 'audit',          label: 'Audit Log',      count: null },
  ];

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">IDGS Secretariat</div>
        <nav>
          {nav.map(n => (
            <Link key={n.id} href={`/${n.id}`} className={active === n.id ? 'active' : ''}>
              <span>{n.label}</span>
              {n.count != null && <span className="count">{n.count}</span>}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
