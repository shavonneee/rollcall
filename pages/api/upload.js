import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' });

  const uploadDir = path.join(process.cwd(), 'public/uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const form = formidable({ uploadDir, keepExtensions: true });

  form.parse(req, (err, fields, files) => {
    if (err) return res.status(500).json({ message: 'Upload error' });

    const file = files.file[0];
    const filename = fields.filename[0];
    const destPath = uploadDir + '/' + filename;

    fs.copyFileSync(file.filepath, destPath);
    fs.unlinkSync(file.filepath);
    return res.status(200).json({ message: `File uploaded`, filename });
  });
}