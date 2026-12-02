import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

// KaTeX's fonts, copied out of the installed package at build time. No CDN.
export const dynamic = 'force-static';
export const dynamicParams = false;

const fonts = path.join(process.cwd(), 'node_modules/katex/dist/fonts');

export async function generateStaticParams() {
  const files = await readdir(fonts);
  return files.filter((file) => file.endsWith('.woff2')).map((file) => ({ file }));
}

export async function GET(_request, { params }) {
  const { file } = await params;
  if (!/^KaTeX_[A-Za-z0-9-]+\.woff2$/.test(file)) return new Response(null, { status: 404 });
  return new Response(await readFile(path.join(fonts, file)), {
    headers: { 'Content-Type': 'font/woff2' },
  });
}
