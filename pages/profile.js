import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Nav from '../components/Nav';

export default function Profile() {
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', bio: '', course: '' });
  const [editing, setEditing] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem('student');
    if (!stored) {
      router.push('/login');
      return;
    }
    const s = JSON.parse(stored);
    setStudent(s);
    setForm({ name: s.name, email: s.email, bio: s.bio, course: s.course });
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setUploadFile(file);
    if (file) setPreview(URL.createObjectURL(file));
  };

  const handlePhotoUpdate = async () => {
    if (!uploadFile) return alert('Please select a photo!');
    const formData = new FormData();
    formData.append('file', uploadFile);
    formData.append('email', student.email);

    const res = await fetch('/api/auth/updateprofile', { method: 'POST', body: formData });
    const data = await res.json();
    console.log('student.photo after update:', data.filename);

    if (res.ok) {
      const updatedStudent = { ...student, photo: data.filename };
      localStorage.setItem('student', JSON.stringify(updatedStudent));
      setStudent(updatedStudent);
      setUploadFile(null);
      setPreview(null);
      alert('Profile picture updated!');
        window.location.reload(); 
    } else {
      alert(data.message);
    }
  };

  const handleRemovePhoto = async () => {
    await fetch(`/api/students/${student.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, photo: '' }),
    });
    const updatedStudent = { ...student, photo: '' };
    localStorage.setItem('student', JSON.stringify(updatedStudent));
    setStudent(updatedStudent);
    setPreview(null);
    setUploadFile(null);
    alert('Profile picture removed!');
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await fetch(`/api/students/${student.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    alert(data.message);
    localStorage.setItem('student', JSON.stringify({ ...student, ...form }));
    setStudent({ ...student, ...form });
    setEditing(false);
  };

  if (!student) return null;

  return (
    <>
      <Nav />

      <div className="page">
        <h1 className="page-title">My Registration</h1>
        <p className="page-sub">View and update your event registration details.</p>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div className="student-avatar" style={{ width: '64px', height: '64px', fontSize: '1.4rem' }}>
              {preview ? (
                <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              ) : student.photo ? (
                <img src={`/api/uploads/${student.photo}`} alt={student.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
              ) : (
                student.name ? student.name[0].toUpperCase() : '?'
              )}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1rem' }}>{student.name}</div>
              <div style={{ color: 'var(--ink-muted)', fontSize: '0.85rem' }}>{student.email}</div>
            </div>
          </div>

          <div className="field">
            <label>Profile Picture</label>
            <div className="file-upload-area" onClick={() => document.getElementById('photoInput').click()}>
              <input type="file" id="photoInput" accept="image/*" onChange={handleFileChange} />
              <span className="file-upload-label">{uploadFile ? uploadFile.name : 'Click to choose a photo'}</span>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
              <button
                onClick={handlePhotoUpdate}
                style={{ flex: 1, padding: '0.55rem', background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
              >
                Update Photo
              </button>
              {student.photo && (
                <button
                  onClick={handleRemovePhoto}
                  style={{ flex: 1, padding: '0.55rem', background: 'var(--border)', color: 'var(--ink)', border: 'none', borderRadius: '8px', fontSize: '0.85rem', fontFamily: 'Inter, sans-serif', cursor: 'pointer' }}
                >
                  Remove Photo
                </button>
              )}
            </div>
          </div>

          {!editing ? (
            <>
              <div className="field">
                <label>Name</label>
                <div style={{ fontSize: '0.95rem', padding: '0.65rem 0' }}>{student.name}</div>
              </div>
              <div className="field">
                <label>Bio</label>
                <div style={{ fontSize: '0.95rem', padding: '0.65rem 0' }}>{student.bio}</div>
              </div>
              <div className="field">
                <label>Course</label>
                <div style={{ fontSize: '0.95rem', padding: '0.65rem 0' }}>{student.course}</div>
              </div>
            </>
          ) : (
            <>
              <div className="field">
                <label>Name</label>
                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="field">
                <label>Bio</label>
                <input value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} />
              </div>
              <div className="field">
                <label>Course</label>
                <input value={form.course} onChange={e => setForm({...form, course: e.target.value})} />
              </div>
            </>
          )}
        </div>

        {!editing ? (
          <button className="btn" onClick={() => setEditing(true)}>Edit Details</button>
        ) : (
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button className="btn" onClick={handleUpdate}>Save Changes</button>
            <button className="btn" style={{ background: 'var(--border)', color: 'var(--ink)' }} onClick={() => setEditing(false)}>Cancel</button>
          </div>
        )}
      </div>
    </>
  );
}