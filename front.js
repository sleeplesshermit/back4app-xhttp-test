// front — tiny HTTP front: health check on /, everything else is piped
// verbatim to the local service on 127.0.0.1:18080.
const http = require('http');
const PORT = parseInt(process.env.PORT || '3000', 10);
const server = http.createServer((req, res) => {
  if ((req.url === '/' || req.url === '/healthz') && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok\n');
    return;
  }
  const up = http.request({ host: '127.0.0.1', port: 18080, path: req.url, method: req.method, headers: req.headers }, (upRes) => {
    res.writeHead(upRes.statusCode || 502, upRes.headers);
    upRes.pipe(res);
  });
  up.on('error', () => { if (!res.headersSent) res.writeHead(502); res.end(); });
  req.pipe(up);
});
server.timeout = 0;
server.listen(PORT, '0.0.0.0', () => console.log(`[front] listening on :${PORT}`));
