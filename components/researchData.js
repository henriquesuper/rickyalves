// PRIVATE DRAFT. Do not commit to a public repository before release approval.
export const researchPreview = process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_RESEARCH_PREVIEW === '1';

export const researcher = {
  name: 'Ricky Alves',
  orcid: '0009-0007-7221-1439',
  orcidUrl: 'https://orcid.org/0009-0007-7221-1439',
  email: 'research@rickyalves.com',
};

export const hilbert16 = researchPreview ? {
  slug: 'hilbert16',
  title: "Hilbert's 16th Problem",
  subtitle: 'Formal certification of limit cycles in Lean 4',
  target: 'H(2) ≥ 4',
  status: 'work_in_progress',
  snapshot: '2026-11-24',
  evidenceCommit: '89970355cb7e572155b859b75d229ed391824f68',
  evidenceBranch: 'm7-tube',
  cycles: [
    { number: 1, state: 'reported', bracket: '[0.0034525, 0.0034545]', theorem: 'H16Num.yzC1_bracketCert' },
    { number: 2, state: 'reported', bracket: '[0.0058762, 0.0058782]', theorem: 'H16Num.yzC2_bracketCert' },
    { number: 3, state: 'reported', bracket: '[0.030561, 0.030581]', theorem: 'H16Num.yzC3_bracketCert' },
    { number: 4, state: 'development', bracket: null, theorem: null },
  ],
  audit: { reports: 47, axioms: ['propext', 'Classical.choice', 'Quot.sound'], independentlyReproduced: false },
  cycle3Build: { modules: 250, duration: '43m 46s', exitCode: 0 },
  tags: ['Lean 4', 'Mathlib', 'Certified numerics', 'Dynamical systems'],
  agents: [
    { name: 'Ricky Alves', role: 'Human research direction and publication responsibility' },
    { name: 'Claude', role: 'Research planning and coordination' },
    { name: 'Claude Code', role: 'Formal implementation, builds and integration' },
    { name: 'GrokBot', role: 'Numerical certificate generation' },
    { name: 'ChatGPT', role: 'Critical review and scientific communication' },
    { name: 'Lean 4 kernel', role: 'Formal proof verification' },
  ],
} : null;

export const researchStatus = () => researchPreview ? ({
  project: hilbert16.slug,
  target: hilbert16.target,
  status: hilbert16.status,
  certificates_reported: hilbert16.cycles.filter(c => c.state === 'reported').length,
  certificates_required: hilbert16.cycles.length,
  independently_reproduced: hilbert16.audit.independentlyReproduced,
  snapshot: hilbert16.snapshot,
  commit: hilbert16.evidenceCommit,
}) : null;
