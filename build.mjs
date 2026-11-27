// Production build: minify CSS/JS and copy only public files into dist/.
// Deploy the dist/ folder. Private notes (*.md) and tooling never reach it.
import { build } from 'esbuild';
import { cp, mkdir, rm, readFile, writeFile, stat } from 'node:fs/promises';

const OUT = 'dist';

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

// Static files copied as-is
for (const file of ['index.html', '404.html', 'manifest.json']) {
  await cp(file, `${OUT}/${file}`);
}
await cp('public', `${OUT}/public`, { recursive: true });

// Minified assets (same paths, so no HTML changes are needed)
await build({
  entryPoints: ['styles/main.css'],
  outdir: `${OUT}/styles`,
  minify: true,
  logLevel: 'warning'
});
await build({
  entryPoints: ['scripts/content.js', 'scripts/main.js'],
  outdir: `${OUT}/scripts`,
  minify: true,
  target: 'es2020',
  logLevel: 'warning'
});
await build({
  entryPoints: ['sw.js'],
  outdir: OUT,
  minify: true,
  target: 'es2020',
  logLevel: 'warning'
});

// Keep the sitemap-free site small: report sizes
const report = [];
for (const f of ['styles/main.css', 'scripts/content.js', 'scripts/main.js', 'sw.js', 'index.html']) {
  const before = (await stat(f)).size;
  const after = (await stat(`${OUT}/${f}`)).size;
  report.push(`${f.padEnd(20)} ${(before / 1024).toFixed(1)} KB -> ${(after / 1024).toFixed(1)} KB`);
}
console.log(report.join('\n'));
