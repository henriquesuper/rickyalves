import Link from 'next/link';
import { hilbert16, researcher, researchStatus } from './researchData';

const linkStyle = 'inline-flex max-w-full items-center break-all rounded-md border border-emerald-500/40 px-4 py-2 font-mono text-sm text-emerald-300 transition-colors hover:bg-emerald-500/10 focus-visible:outline-2 focus-visible:outline-emerald-300';

export function PreviewNotice() {
  return <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 font-mono text-sm leading-relaxed text-amber-200">PRIVATE PREVIEW · Research in progress. Reported results have not been independently reproduced. Not for publication.</p>;
}

export function CycleStatus() {
  const count = researchStatus().certificates_reported;
  return <div className="space-y-3">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <p className="font-mono text-sm text-neutral-300">Bracket certificates</p>
      <span className="font-mono text-emerald-300">{count}/{hilbert16.cycles.length} reported</span>
    </div>
    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {hilbert16.cycles.map(c => <li key={c.number} className={'rounded-md border p-3 ' + (c.state === 'reported' ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-amber-500/30 bg-amber-500/5')}>
        <span className="block font-mono text-xs text-neutral-300">CYCLE_0{c.number}</span>
        <span className={'mt-1 block text-sm ' + (c.state === 'reported' ? 'text-emerald-300' : 'text-amber-200')}>{c.state === 'reported' ? 'Build reported' : 'In development'}</span>
      </li>)}
    </ul>
    <p className="text-xs leading-relaxed text-neutral-400">Snapshot: {hilbert16.snapshot}. This counts certificates, not progress toward solving Hilbert’s entire problem.</p>
  </div>;
}

export function ResearchCard({ headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return <article className="overflow-hidden rounded-xl border border-emerald-500/25 bg-black/80 shadow-lg shadow-emerald-950/30">
    <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 bg-white/5 px-5 py-3 font-mono text-xs text-emerald-300">
      <span>RESEARCH_001 // HILBERT16</span><span className="text-amber-200">WORK_IN_PROGRESS</span>
    </div>
    <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.1fr] [&>div]:min-w-0 md:p-8">
      <div className="flex min-h-48 flex-col justify-center rounded-lg border border-emerald-500/20 bg-[#080e0b] p-5">
        <p className="font-mono text-xs tracking-widest text-neutral-400">TARGET THEOREM</p>
        <p className="my-4 text-4xl font-semibold tracking-tight text-emerald-200 sm:text-5xl" role="math" aria-label="H of two greater than or equal to four">{hilbert16.target}</p>
        <p className="text-sm leading-relaxed text-neutral-300">Four isolated periodic orbits in one quadratic vector field. A known lower bound, not a solution of the full problem.</p>
      </div>
      <div className="space-y-4">
        <Heading className="font-mono text-2xl font-semibold text-white">{hilbert16.title}</Heading>
        <p className="leading-relaxed text-neutral-300">{hilbert16.subtitle}. Developing reusable certified numerical methods and Poincaré maps for planar polynomial systems.</p>
        <CycleStatus />
        <div className="flex flex-wrap gap-2">{hilbert16.tags.map(tag => <span key={tag} className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-neutral-300">{tag}</span>)}</div>
        <Link className={linkStyle} href="/research/hilbert16">&gt; cd ./research/hilbert16</Link>
      </div>
    </div>
  </article>;
}

export function OrcidLink() {
  return <a href={researcher.orcidUrl} className="inline-flex flex-wrap items-center gap-2 rounded text-sm text-neutral-300 underline decoration-neutral-600 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-300"><span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A6CE39] text-xs font-bold text-black">iD</span> ORCID: {researcher.orcid}</a>;
}

export default function Research() {
  return <div className="space-y-5">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div><h2 className="font-mono text-2xl font-semibold text-white md:text-4xl">&gt; Research Lab</h2><p className="mt-2 text-neutral-300">Mathematics, formal verification and AI-assisted discovery.</p></div>
      <Link className={linkStyle} href="/research">&gt; ls ./research</Link>
    </div>
    <PreviewNotice />
    <ResearchCard />
    <OrcidLink />
  </div>;
}
