import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { extname } from 'node:path';

import { aviationHandler } from './aviation.mjs';
import { flightHistory } from './cgk-history.mjs';
const aviation=aviationHandler(process.env.AERODATABOX_KEY,fetch,flightHistory(new URL('../raw/cgk-history.json',import.meta.url)));
const root = new URL('../', import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json',
  '.gz': 'application/gzip'
};

// Hanya berkas publik diorama. Jangan sajikan raw, kode sumber, atau metadata Git.
const pages = new Set(['index.html', 'app.js', 'assets/angkutan.js', 'v1-canvas.html', '404.html', 'kunjungan.js', 'sw.js', 'robots.txt', 'sitemap.xml', 'THIRD_PARTY_NOTICES.txt']);
const asset = /^assets\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|webp|png|jpg|json|webmanifest|txt|bin\.gz)$|^assets\/(?:model|modules)\/[\w-]+\.js$/;
const dataset = /^data\/[\w-]+\.bin\.gz$/;

createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
  }
  const path = req.url.split('?')[0];
  if(path==='/api/cgk/live'||path==='/api/cgk/schedule'){
    if(req.method!=='GET'||req.headers['sec-fetch-site']==='cross-site')return res.writeHead(403).end();
    return aviation(path.split('/').pop(),res);
  }
  const file = path === '/' ? 'index.html' : path.slice(1);
  if (!pages.has(file) && !asset.test(file) && !dataset.test(file)) {
    return res.writeHead(404).end();
  }
  const stream = createReadStream(new URL(file, root));
  stream.on('error', () => {
    if (res.headersSent) res.destroy();
    else res.writeHead(404).end();
  });
  res.on('close', () => stream.destroy());
  stream.on('open', () => {
    // Aplikasi mendekompresi berkas .bin.gz sendiri.
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') res.end();
    else stream.pipe(res);
  });
}).listen(8080, '127.0.0.1', () => console.log('Diorama Jabodetabek http://127.0.0.1:8080/'));
