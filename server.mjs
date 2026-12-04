import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSite, applySite } from './scripts/site.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg'};

http.createServer(async (req,res)=>{
  try {
    const requestPath = decodeURIComponent(new URL(req.url, `http://${req.headers.host}`).pathname);
    let relative = requestPath === '/' ? 'index.html' : requestPath.replace(/^\/+/, '');
    let target = path.resolve(root, relative);
    if (!target.startsWith(root)) { res.writeHead(403); res.end('Forbidden'); return; }
    try { if ((await stat(target)).isDirectory()) target = path.join(target,'index.html'); }
    catch { if (!path.extname(target)) target = path.join(root,'index.html'); }
    let body = await readFile(target);
    if (path.extname(target) === '.html') body = applySite(body.toString('utf8'), await readSite(root));
    res.writeHead(200, {'Content-Type':types[path.extname(target)] || 'application/octet-stream','Cache-Control':'no-cache'});
    res.end(body);
  } catch {
    res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');
  }
}).listen(port, '0.0.0.0', ()=>console.log(`Store preview: http://localhost:${port}`));
