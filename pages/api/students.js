import db from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const [rows] = await db.query('SELECT id, name, email, bio, course, photo FROM students');
    return res.status(200).json(rows);
  }

  if (req.method === 'POST') {
    const { name, email, bio, course, photo, password } = req.body;
    try {
      await db.query(
        'INSERT INTO students (name, email, bio, course, photo, password) VALUES (?, ?, ?, ?, ?, ?)',
        [name, email, bio, course, photo, password]
      );
      return res.status(201).json({ message: 'Registered!' });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ message: 'This email is already registered!' });
      }
      return res.status(500).json({ message: 'Server error' });
    }
  }
}