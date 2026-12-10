import { cp, mkdir, rm, access } from 'node:fs/promises';

const files = ['index.html', '404.html', 'styles.css', 'images', 'impressum', 'datenschutz', 'portrait.jpg', 'favicon.ico', 'robots.txt', 'sitemap.xml', '.nojekyll'];
for (const file of files) await access(file);
await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of files) await cp(file, `dist/${file}`, { recursive: true });
console.log('Portfolio static files prepared in dist');
