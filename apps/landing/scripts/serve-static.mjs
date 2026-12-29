import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'out');
const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '127.0.0.1';

const types = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

function safeJoin(base, requestPath) {
  const decoded = decodeURIComponent(requestPath.split('?')[0] ?? '/');
  const resolved = path.resolve(base, `.${decoded}`);
  if (resolved !== base && !resolved.startsWith(base + path.sep)) return null;
  return resolved;
}

function resolveFile(requestPath) {
  const candidate = safeJoin(root, requestPath);
  if (!candidate) return null;
  const tries = [candidate];
  if (!path.extname(candidate)) {
    tries.push(`${candidate}.html`, path.join(candidate, 'index.html'));
  }
  for (const file of tries) {
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

if (!existsSync(root)) {
  console.error(`Static export not found at ${root}. Run pnpm build first.`);
  process.exit(1);
}

const server = createServer((request, response) => {
  const url = request.url ?? '/';
  const file = resolveFile(url) ?? resolveFile('/404.html');
  if (!file) {
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Not found');
    return;
  }
  const status = file.endsWith(`${path.sep}404.html`) && resolveFile(url) === null ? 404 : 200;
  const extension = path.extname(file);
  const fallbackType =
    path.basename(file) === 'opengraph-image' ? 'image/png' : 'application/octet-stream';
  response.writeHead(status, {
    'content-type': types[extension] ?? fallbackType,
  });
  createReadStream(file).pipe(response);
});

server.listen(port, host, () => {
  console.log(`Ferry landing: http://${host}:${String(port)}`);
});
