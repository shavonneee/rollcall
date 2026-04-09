import Link from 'next/link';
import Nav from '../components/Nav';

export async function getServerSideProps() {
  const res = await fetch('http://localhost:3000/api/students');
  const students = await res.json();
  return { props: { students } };
}

export default function Dashboard({ students }) {
  return (
    <>
      <Nav />

      <div className="page" style={{ maxWidth: '780px' }}>
        <h1 className="page-title">Registered Students</h1>
        <p className="page-sub">{students.length} student{students.length !== 1 ? 's' : ''} signed up so far.</p>

        <div className="dashboard-grid">
          {students.length === 0 ? (
            <div className="empty">No students registered yet.</div>
          ) : (
            students.map(s => (
              <div className="student-card" key={s.id}>
                <div className="student-avatar">
                  {s.photo ? (
                    <img src={`/api/uploads/${s.photo}`} alt={s.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    s.name ? s.name[0].toUpperCase() : '?'
                  )}
                </div>
                <div className="student-info">
                  <div className="student-name">
                    {s.name} <span>· {s.email}</span>
                  </div>
                  {/* Intentional XSS vulnerability */}
                  <div className="student-bio" dangerouslySetInnerHTML={{ __html: s.bio }} />
                </div>
                <div className="student-course-badge">{s.course}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}