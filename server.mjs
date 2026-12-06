import { createServer } from 'node:http';
import handleLab from './lab.mjs';

const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 3000);
const server = createServer((req, res) => {
  const address = server.address();
  if (req.headers.host !== `${host}:${address.port}` && req.headers.host !== `localhost:${address.port}`) {
    res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ error: 'Use the local dashboard address.' }));
  }
  return handleLab(req, res);
});

server.listen(port, host, () => {
  console.log(`Light-Lag Lab: http://${host}:${server.address().port}`);
});
