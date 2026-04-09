export async function getServerSideProps() {
  const res = await fetch('http://localhost:3000/api/students');
  const students = await res.json();
  return { props: { students } };
}

export default function Dashboard({ students }) {
  return (
    <div>
      <h1>Registered Students</h1>
      {students.map(s => (
        <div key={s.id}>
          <p>{s.name} — {s.course}</p>
          {/* Intentional XSS vulnerability */}
          <div dangerouslySetInnerHTML={{ __html: s.bio }} />
        </div>
      ))}
    </div>
  );
}