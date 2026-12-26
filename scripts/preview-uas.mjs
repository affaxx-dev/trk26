// Local QA only. Do not expose repository metadata or the real cloud configuration.
import { createServer } from 'node:http';
import { readFileSync, readdirSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const types = {html:'text/html',js:'text/javascript',css:'text/css',json:'application/manifest+json',png:'image/png',svg:'image/svg+xml'};
const files = ['index.html','privacy.html','manifest.json','sw.js'];
for (const dir of ['assets','assets/labs','data']) {
  for (const name of readdirSync(new URL(dir+'/',root))) {
    if (/^[\w-]+\.(js|css|png|svg)$/.test(name)) files.push(dir+'/'+name);
  }
}
const routes = new Map(files.map(file => ['/belajar/'+file,file]));
routes.set('/belajar/','index.html');
const port = Number(process.argv[2] || 4178);
createServer((req,res)=>{
  const file = routes.get(req.url.split('?')[0]);
  if (!file || !['GET','HEAD'].includes(req.method)) {
    res.writeHead(404);
    return res.end();
  }
  const body = file === 'assets/cloud-config.js'
    ? 'window.PORTAL_CLOUD_CONFIG = {};'
    : readFileSync(new URL(file, root));
  res.writeHead(200,{
    'Content-Type':types[file.split('.').pop()],
    'Cache-Control':'no-store',
    'Content-Security-Policy':"connect-src 'self'; frame-src 'none'; script-src 'self'"
  });
  res.end(body);
}).listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${port}/belajar/ PID ${process.pid}`));
