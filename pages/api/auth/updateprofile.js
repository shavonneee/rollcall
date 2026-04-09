import formidable from 'formidable';
import fs from 'fs';
import path from 'path';
import db from '../../../lib/db';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const uploadDir = path.join(process.cwd(), 'public/uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = formidable({ uploadDir, keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ message: 'Upload error' });

    const file = files.file[0];
    const email = fields.email[0];
    const safeFilename = `${Date.now()}_${file.originalFilename.replace(/[^a-zA-Z0-9._-]/g, '')}`;
    const destPath = path.join(uploadDir, safeFilename);

    fs.renameSync(file.filepath, destPath);

    await db.query('UPDATE students SET photo = ? WHERE email = ?', [safeFilename, email]);

    return res.status(200).json({ message: 'Profile picture updated!', filename: safeFilename });
  });
}