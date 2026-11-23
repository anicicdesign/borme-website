import type { Request, Response } from 'express';

export default async function handler(req: Request, res: Response) {
  const { name, email, colour, message, lang } = req.body as {
    name?: string;
    email?: string;
    colour?: string;
    message?: string;
    lang?: string;
  };

  if (!name || !email || !message) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  // Log the inquiry (replace with email integration when ready)
  console.log('[Contact inquiry]', { name, email, colour, message, lang, receivedAt: new Date().toISOString() });

  res.status(200).json({ ok: true });
}
