import handleLab from '../lab.mjs';

export default function handler(req, res) {
  return handleLab(req, res, req.method === 'GET' ? '/' : '/api/compare');
}
