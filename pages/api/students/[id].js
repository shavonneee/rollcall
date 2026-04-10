import db from '../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    const { name, email, bio, course, photo } = req.body;
    const sanitizedBio = bio ? bio.replace(/<[^>]*>/g, '') : bio;
    await db.query(
      'UPDATE students SET name=?, email=?, bio=?, course=?, photo=? WHERE id=?',
      [name, email, sanitizedBio, course, photo, id]
    );
    return res.status(200).json({ message: 'Updated!' });
  }
}