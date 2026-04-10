import { useState } from 'react';
import Link from 'next/link';
import Nav from '../components/Nav';

export default function Home() {
  const [form, setForm] = useState({ name: '', email: '', password: '', bio: '', course: '' });
  const [uploadFile, setUploadFile] = useState(null);
  const [filename, setFilename] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.bio || !form.course) {
      alert('Please fill in all fields!');
      return;
    }

    let photoFilename = '';

    if (uploadFile) {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('filename', filename || uploadFile.name);
      await fetch('/api/upload', { method: 'POST', body: formData });
      photoFilename = filename || uploadFile.name;
    }

    const result = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, photo: photoFilename }),
    });

    const data = await result.json();
    if (result.status === 409) {
      alert(data.message);
      return;
    }

    alert('Registered!');
    setForm({ name: '', email: '', password: '', bio: '', course: '' });
    setUploadFile(null);
    setFilename('');
  };

  return (
    <>
      <Nav />

      <div className="page">
        <h1 className="page-title">Event Registration</h1>
        <p className="page-sub">Sign up to attend this semester's event.</p>

        <div className="card">
          <div className="card-title">Your Details</div>
          <form onSubmit={handleSubmit}>
            <div className="field-row">
              <div className="field">
                <label>Full Name</label>
                <input value={form.name} required onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" autoComplete="off" value={form.email} required onChange={e => setForm({...form, email: e.target.value})} />
              </div>
            </div>
            <div className="field">
              <label>Course</label>
              <input placeholder="3 character course code (e.g. ABC)" value={form.course} required onChange={e => setForm({...form, course: e.target.value})} />
            </div>
            <div className="field">
              <label>Bio</label>
              <input placeholder="Tell us a bit about yourself..." value={form.bio} required onChange={e => setForm({...form, bio: e.target.value})} />
            </div>
            <div className="field">
              <label>Password</label>
              <input type="password" placeholder="Set a new password for your account" autoComplete="new-password" value={form.password} required onChange={e => setForm({...form, password: e.target.value})} />
            </div>
            <div className="field">
              <label>Photo of You (for easy identification purposes)</label>
              <div className="file-upload-area" onClick={() => document.getElementById('fileInput').click()}>
                <input type="file" id="fileInput" onChange={e => { setUploadFile(e.target.files[0]); setFilename(e.target.files[0]?.name || ''); }} />
                <span className="file-upload-label">{uploadFile ? uploadFile.name : 'Click to choose a file'}</span>
              </div>
            </div>
            <div className="field">
              <label>Save as</label>
              <input placeholder="myprofile.png" value={filename} onChange={e => setFilename(e.target.value)} />
            </div>
          </form>
        </div>
        <button className="btn" onClick={handleSubmit}>Register</button>
      </div>
    </>
  );
}