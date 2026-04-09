import db from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const [rows] = await db.query('SELECT * FROM students');
    return res.status(200).json(rows);
  }

  if (req.method === 'POST') {
    const { name, email, bio, course } = req.body;
    await db.query(
      'INSERT INTO students (name, email, bio, course) VALUES (?, ?, ?, ?)',
      [name, email, bio, course]
    );
    return res.status(201).json({ message: 'Registered!' });
  }
}