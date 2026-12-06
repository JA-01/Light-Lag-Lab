import { timingSafeEqual } from 'node:crypto';
import handleLab from '../lab.mjs';

const code = process.env.LAB_ACCESS_CODE;
const expected = code && Buffer.from(`Basic ${Buffer.from(`lab:${code}`).toString('base64')}`);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (!expected) {
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Set LAB_ACCESS_CODE in the Vercel project and redeploy.');
  }

  const auth = Buffer.from(req.headers.authorization ?? '');
  if (auth.length !== expected.length || !timingSafeEqual(auth, expected)) {
    res.writeHead(401, {
      'Content-Type': 'text/plain; charset=utf-8',
      'WWW-Authenticate': 'Basic realm="Light-Lag Lab", charset="UTF-8"',
    });
    return res.end('Sign in as lab with the lab access code.');
  }

  return handleLab(req, res, req.method === 'GET' ? '/' : '/api/compare');
}
