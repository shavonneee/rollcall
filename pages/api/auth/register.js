import db from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const { email, password } = req.body;

  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  try {
    await db.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, password]);
    return res.status(201).json({ message: 'Account created!' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Email already registered!' });
    }
    return res.status(500).json({ message: 'Server error' });
  }
}