import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const student = localStorage.getItem('student');
    setLoggedIn(!!student);
  }, [router.pathname]);

  const handleLogout = () => {
    localStorage.removeItem('student');
    setLoggedIn(false);
    router.push('/login');
  };

  return (
    <nav>
      <a href="/" className="nav-logo">Roll<span>Call</span></a>
      <div className="nav-links">
        <Link href="/">Register for Event</Link>
        <Link href="/dashboard">Dashboard</Link>
        {loggedIn ? (
          <>
            <Link href="/profile">Profile</Link>
            <button onClick={handleLogout} className="nav-btn">Logout</button>
          </>
        ) : (
          <Link href="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}