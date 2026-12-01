import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { researchPreview } from '../../../components/researchData';

// Built once at build time, so the deployed server never has to read the file from disk.
export const dynamic = 'force-static';

export async function GET() {
  if (!researchPreview) return new Response(null, { status: 404 });
  const page = path.join(process.cwd(), 'app/research/hilbert16/folha.html');
  return new Response(await readFile(page), {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
