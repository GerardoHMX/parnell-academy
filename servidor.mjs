// Servidor local para revisar el sitio. Uso: npm start
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const puerto = Number(process.env.PORT) || 4173;

createServer(async (req, res) => {
  const ruta = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  const archivo = join('dist', ruta.endsWith('/') ? `${ruta}index.html` : ruta);
  try {
    const cuerpo = await readFile(archivo);
    res.writeHead(200, { 'Content-Type': TIPOS[extname(archivo)] ?? 'application/octet-stream' }).end(cuerpo);
  } catch {
    res.writeHead(404, { 'Content-Type': TIPOS['.html'] }).end(await readFile(ruta.startsWith('/en/') ? 'dist/en/404.html' : 'dist/404.html').catch(() => 'Generando el sitio. Recarga en unos segundos.'));
  }
}).listen(puerto, '127.0.0.1', () => console.log(`Abre http://localhost:${puerto}`));
