import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { researchPreview } from '../../../components/researchData';

export async function GET() {
  if (!researchPreview) return new Response(null, { status: 404 });
  const page = path.join(process.cwd(), 'app/research/hilbert16/folha.html');
  return new Response(await readFile(page), {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
