import db from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  const [rows] = await db.query(
    'SELECT id, name, email, bio, course, photo FROM students WHERE email = ? AND password = ?',
    [email, password]
  );

  if (rows.length === 0) return res.status(401).json({ message: 'Invalid email or password' });

  return res.status(200).json({ message: 'Login successful', student: rows[0] });
}