import Link from 'next/link';
import { hilbert16, researcher } from './researchData';

const linkStyle = 'inline-flex max-w-full items-center break-all rounded-md border border-emerald-500/40 px-4 py-2 font-mono text-sm text-emerald-300 transition-colors hover:bg-emerald-500/10 focus-visible:outline-2 focus-visible:outline-emerald-300';
const primaryLinkStyle = 'inline-flex max-w-full items-center break-all rounded-md border border-emerald-300 bg-emerald-300 px-4 py-2 font-mono text-sm font-semibold text-black transition-colors hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300';

// Shown only while the section is behind researchPreview. Remove it at release.
export function PreviewNotice() {
  return <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4 font-mono text-sm leading-relaxed text-amber-200">PRIVATE PREVIEW · This section is not public yet. Not for publication.</p>;
}

// Still frame of the explainer's teaching example: two trails closing in on one circle.
// It is not a picture of the four cycles in the proof.
export function WindThumbnail() {
  return <figure className="m-0 flex h-full flex-col justify-center rounded-lg border border-emerald-500/20 bg-[#080e0b] p-4">
    <svg viewBox="0 0 240 200" role="img" aria-label="Two leaf trails, one starting inside and one outside, closing in on the same dashed circle" className="block w-full">
      <defs><filter id="research-thumb-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.6" /></filter></defs>
      <circle cx="120" cy="100" r="58" fill="none" stroke="#9bffc0" strokeOpacity=".14" strokeWidth="12" filter="url(#research-thumb-soft)" />
      <circle cx="120" cy="100" r="58" fill="none" stroke="#97b7a4" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="120" cy="100" r="1.4" fill="#d4e1cb" />
      <path fill="none" stroke="#74ffae" strokeWidth="2" d="M138.0 100.0L139.7 97.8L141.3 95.2L142.7 92.2L143.7 88.8L144.3 85.1L144.4 81.0L144.0 76.8L142.8 72.4L141.0 68.0L138.4 63.8L135.1 60.0L131.1 56.5L126.6 53.7L121.5 51.6L116.0 50.2L110.4 49.6L104.5 49.9L98.7 51.0L93.1 52.9L87.7 55.6L82.6 59.0L78.0 63.0L73.9 67.6L70.3 72.8L67.4 78.3L65.1 84.1L63.5 90.2L62.7 96.5L62.5 102.8L63.1 109.1L64.4 115.3L66.3 121.3L68.9 127.1L72.2 132.6L76.0 137.7L80.4 142.3L85.3 146.4L90.6 149.9L96.2 152.9L102.2 155.2L108.3 156.8L114.7 157.7L121.0 158.0L127.4 157.5L133.6 156.4L139.8 154.5L145.6 152.0L151.2 148.9L156.4 145.2L161.1 140.9" />
      <path fill="none" stroke="#d0a4ff" strokeWidth="2" d="M202.9 100.0L195.1 91.7L189.1 84.5L184.0 78.1L179.1 72.2L174.3 66.7L169.3 61.7L164.1 57.2L158.7 53.2L153.0 49.7L147.1 46.8L141.0 44.5L134.7 42.8L128.3 41.7L121.8 41.3L115.4 41.6L109.0 42.6L102.8 44.2L96.8 46.5L91.1 49.4L85.8 53.0L80.8 57.0L76.4 61.6L72.4 66.6L69.1 72.1L66.3 77.8L64.2 83.9L62.8 90.1L62.1 96.4L62.0 102.8L62.7 109.2L64.1 115.4L66.1 121.4L68.8 127.2L72.1 132.7L75.9 137.7L80.4 142.3L85.2 146.4L90.6 150.0L96.2 152.9L102.2 155.2L108.3 156.8" />
      <circle cx="138" cy="100" r="3" fill="#080e0b" stroke="#74ffae" strokeWidth="1.2" />
      <circle cx="202.9" cy="100" r="3" fill="#080e0b" stroke="#d0a4ff" strokeWidth="1.2" />
      <path fill="#74ffae" transform="translate(161.1 140.9) rotate(-51) scale(.7)" d="M-9 0Q-2 -9 9 -2Q4 6 -6 4L-9 0Z" />
      <path fill="#d0a4ff" transform="translate(108.3 156.8) rotate(6) scale(.7)" d="M-9 0Q-2 -9 9 -2Q4 6 -6 4L-9 0Z" />
    </svg>
    <figcaption className="mt-3 text-xs leading-relaxed text-neutral-400">Teaching example from the explainer: two leaves, one wind, the same circle. Not a picture of the proof&rsquo;s four cycles.</figcaption>
  </figure>;
}

function Fact({ label, value }) {
  return <li className="rounded-md border border-emerald-500/25 bg-emerald-500/5 p-3">
    <span className="block font-mono text-xs text-neutral-300">{label}</span>
    <span className="mt-1 block text-sm text-emerald-200">{value}</span>
  </li>;
}

export function ResearchCard({ headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return <article className="overflow-hidden rounded-xl border border-emerald-500/25 bg-black/80 shadow-lg shadow-emerald-950/30">
    <div className="flex flex-wrap justify-between gap-2 border-b border-white/10 bg-white/5 px-5 py-3 font-mono text-xs text-emerald-300">
      <span>RESEARCH_001 // HILBERT16</span><span className="text-amber-200">COMPUTER_CHECKED // UNDER_REVIEW</span>
    </div>
    <div className="grid gap-6 p-5 md:grid-cols-[1fr_1.1fr] [&>*]:min-w-0 md:p-8">
      <WindThumbnail />
      <div className="space-y-4">
        <Heading className="font-mono text-2xl font-semibold text-white">{hilbert16.title}</Heading>
        <p className="leading-relaxed text-neutral-300">A formal proof, written in Lean, that a planar vector field given by quadratic formulas (a &ldquo;wind map&rdquo;) can have at least four limit cycles: closed paths with no other closed path right next to them. Mathematicians write this as <span role="math" aria-label="H of two is greater than or equal to four" className="whitespace-nowrap font-semibold text-emerald-200">{hilbert16.claim}</span>.</p>
        <p className="leading-relaxed text-neutral-300">The result is not new. It has been known since {hilbert16.knownSince}. What this project adds is a proof a computer can check step by step.</p>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <Fact label="DIRECTED_BY" value="Ricky Alves" />
          <Fact label="WRITTEN_BY" value="AI agents" />
          <Fact label="CHECKED_BY" value={`Lean's kernel and ${hilbert16.checks.externalCheckersAccepted} external checkers`} />
        </ul>
        <p className="text-sm leading-relaxed text-neutral-400">Specialists still need to review the definitions and the final statements. This is not a solution of Hilbert&rsquo;s 16th problem.</p>
        <div className="flex flex-wrap gap-2">{hilbert16.tags.map(tag => <span key={tag} className="rounded border border-white/10 px-2 py-1 font-mono text-xs text-neutral-300">{tag}</span>)}</div>
        <div className="flex flex-wrap gap-3">
          <Link className={primaryLinkStyle} href={hilbert16.explainerPath}>&gt; ./open_explainer</Link>
          <a className={linkStyle} href={hilbert16.releaseUrl} target="_blank" rel="noopener noreferrer">&gt; ./view_proof<span className="sr-only"> on GitHub, opens in a new tab</span></a>
        </div>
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
      <div><h2 className="font-mono text-2xl font-semibold text-white md:text-4xl">&gt; Research Lab</h2><p className="mt-2 text-neutral-300">Mathematics, formal verification and AI-assisted proof.</p></div>
      <Link className={linkStyle} href="/research">&gt; ls ./research</Link>
    </div>
    <PreviewNotice />
    <ResearchCard />
    <OrcidLink />
  </div>;
}
