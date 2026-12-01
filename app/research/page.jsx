import { notFound } from 'next/navigation';
import { researchPreview, researcher, hilbert16 } from '../../components/researchData';
import { ResearchCard, PreviewNotice, OrcidLink } from '../../components/Research';

export const metadata = {
  title: 'Research Lab (private preview)',
  description: 'Independent research in formal verification and computational mathematics.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/research' },
};

export default function ResearchPage() {
  if (!researchPreview) notFound();
  return <main className="mx-auto min-h-screen max-w-6xl space-y-8 px-5 pb-32 pt-28 text-white sm:px-8">
    <p className="font-mono text-xs tracking-widest text-emerald-300">~/RICKY_ALVES/RESEARCH</p>
    <header className="max-w-3xl space-y-4">
      <h1 className="font-mono text-3xl font-semibold sm:text-5xl">Research Lab</h1>
      <p className="text-lg leading-relaxed text-neutral-300">{researcher.name} · Independent researcher and software engineer. Exploring formal verification, dynamical systems and AI-assisted proof.</p>
      <OrcidLink />
    </header>
    <PreviewNotice />
    <section aria-labelledby="projects-heading" className="space-y-4">
      <h2 id="projects-heading" className="font-mono text-2xl text-white">&gt; Active research</h2>
      <ResearchCard headingLevel={3} />
    </section>
    <section aria-labelledby="publications-heading" className="space-y-3 border-t border-white/10 pt-8">
      <h2 id="publications-heading" className="font-mono text-2xl text-white">&gt; Publications</h2>
      <p className="leading-relaxed text-neutral-300">Formal artifact: <a className="text-emerald-300 underline underline-offset-4" href={hilbert16.releaseUrl}>hilbert16-lean {hilbert16.release}</a>, released before the paper, which will follow. DOI: <a className="text-emerald-300 underline underline-offset-4 break-all" href={hilbert16.doiUrl}>{hilbert16.doi}</a>.</p>
    </section>
    <p className="text-sm text-neutral-300">Research contact: <a className="text-emerald-300 underline" href={`mailto:${researcher.email}`}>{researcher.email}</a></p>
  </main>;
}
