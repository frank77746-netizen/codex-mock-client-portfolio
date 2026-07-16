import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const projects = [
  ['football-watch-party', 4173],
  ['pet-grooming-assistant', 4174],
  ['anti-fraud-dashboard', 4175],
  ['store-weather-ops', 4176],
  ['topic-radar-workbench', 4177],
];
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };

for (const [directory, port] of projects) {
  const root = resolve(directory);
  http.createServer(async (request, response) => {
    try {
      const url = new URL(request.url, 'http://localhost');
      const relative = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
      const file = normalize(join(root, relative));
      if (!file.startsWith(root)) {
        response.writeHead(403).end();
        return;
      }
      const body = await readFile(file);
      response.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
      response.end(body);
    } catch {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
      response.end('找不到頁面');
    }
  }).listen(port, 'localhost');
}

console.log(`Portfolio servers ready: ${projects.map(([, port]) => `http://localhost:${port}`).join(', ')}`);
