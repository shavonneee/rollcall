import { useState } from 'react';

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', bio: '', course: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    alert('Registered!');
    setForm({ name: '', email: '', bio: '', course: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
      <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      <input placeholder="Bio" value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} />
      <input placeholder="Course" value={form.course} onChange={e => setForm({...form, course: e.target.value})} />
      <button type="submit">Register</button>
    </form>
  );
}