import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      alert('Please fill in all fields!');
      return;
    }

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.status === 401) {
      alert(data.message);
      return;
    }

    localStorage.setItem('student', JSON.stringify(data.student));
    router.push('/profile');
  };

  return (
    <>
      <Nav />

      <div className="page">
        <h1 className="page-title">Login</h1>
        <p className="page-sub">Access your registration details.</p>

        <div className="card">
          <div className="card-title">Your Credentials</div>
          <form onSubmit={handleLogin}>
            <div className="field">
              <label>Email</label>
              <input type="email" value={form.email} required onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="field">
              <label>Password</label>
              <input type="password" value={form.password} required onChange={e => setForm({...form, password: e.target.value})} />
            </div>
          </form>
        </div>
        <button className="btn" onClick={handleLogin}>Login</button>

        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
          Don't have an account? <Link href="/" style={{ color: 'var(--accent)' }}>Register for the event first</Link>
        </p>
      </div>
    </>
  );
}