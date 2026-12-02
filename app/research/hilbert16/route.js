import { readFile } from 'node:fs/promises';
import path from 'node:path';
import katex from 'katex';
import { researchPreview } from '../../../components/researchData';

// Built once at build time, so the deployed server never has to read the file from disk.
export const dynamic = 'force-static';

const katexDist = path.join(process.cwd(), 'node_modules/katex/dist');

// KaTeX's own stylesheet, inlined like the rest of the page's CSS. Only the woff2 files are kept,
// and they are served from the package by the katex/[file] route next to this one.
async function katexStyles() {
  const css = await readFile(path.join(katexDist, 'katex.min.css'), 'utf8');
  return css
    .replace(/,url\(fonts\/[^)]+\.woff\) format\("woff"\),url\(fonts\/[^)]+\.ttf\) format\("truetype"\)/g, '')
    .replace(/url\(fonts\//g, 'url(/research/hilbert16/katex/');
}

// <tex>…</tex> in folha.html is LaTeX, rendered here to HTML plus MathML. Nothing runs in the browser.
function renderMath(html) {
  return html.replace(/<tex( display)?>([^<]*)<\/tex>/g, (_, display, tex) =>
    katex.renderToString(tex, {
      displayMode: Boolean(display),
      output: 'htmlAndMathml',
      throwOnError: true,
      // \htmlClass colors the three parts of H(2) ≥ 4; the LaTeX is ours, not user input.
      trust: true,
      strict: (code) => (code === 'htmlExtension' ? 'ignore' : 'error'),
    }));
}

export async function GET() {
  if (!researchPreview) return new Response(null, { status: 404 });
  const page = path.join(process.cwd(), 'app/research/hilbert16/folha.html');
  const html = renderMath(await readFile(page, 'utf8'))
    .replace('<!--katex-css-->', `<style>${await katexStyles()}</style>`);
  return new Response(html, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
