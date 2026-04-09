import db from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Method not allowed' });

  const { email } = req.query;
  if (!email) return res.status(400).json({ message: 'Email required' });

  const [rows] = await db.query(
    'SELECT id, name, email, bio, course, photo FROM students WHERE email = ?',
    [email]
  );

  if (rows.length === 0) return res.status(404).json({ message: 'Not found' });

  return res.status(200).json(rows[0]);
}