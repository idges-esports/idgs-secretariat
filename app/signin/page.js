'use client';
import { useState } from 'react';
import { sbBrowser } from '../../lib/supabase-browser';
export default function SignIn() {
  const [email, setEmail] = useState(''); const [sent, setSent] = useState(false); const [err, setErr] = useState('');
  async function send(e) { e.preventDefault(); setErr(''); const { error } = await sbBrowser().auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin + '/auth/callback' } }); if (error) setErr(error.message); else setSent(true); }
  return (<main className="signin"><div className="signin-card"><h1 style={{ marginBottom: 8 }}>Secretariat</h1><p style={{ color: 'var(--ink-60)', fontSize: 14 }}>Sign in with your Secretariat email.</p>{sent ? <p>Check your inbox — the link opens the Secretariat.</p> : (<form onSubmit={send}><input type="email" required placeholder="you@idgs.in" value={email} onChange={e => setEmail(e.target.value)} />{err && <p style={{ color: 'var(--people)', fontSize: 13 }}>{err}</p>}<button type="submit" className="btn-primary" style={{ width: '100%' }}>Send Sign-In Link</button></form>)}</div></main>);
}
