// PRIVATE DRAFT. Do not commit to a public repository before release approval.
export const researchPreview = process.env.NODE_ENV === 'development' &&
  process.env.NEXT_PUBLIC_RESEARCH_PREVIEW === '1';

export const researcher = {
  name: 'Ricky Alves',
  orcid: '0009-0007-7221-1439',
  orcidUrl: 'https://orcid.org/0009-0007-7221-1439',
  email: 'research@rickyalves.com',
};

// Facts follow the public release v1.0.0 (README, notes/VERIFICATION.md, AI_CONTRIBUTIONS.md).
export const hilbert16 = researchPreview ? {
  slug: 'hilbert16',
  title: "Hilbert's 16th Problem",
  subtitle: "A Lean 4 proof, checked by Lean's kernel, that H(2) ≥ 4",
  claim: 'H(2) ≥ 4',
  knownSince: '1979 and 1980',
  status: 'computer_checked_under_review',
  release: 'v1.0.0',
  snapshot: '2026-11-29',
  explainerPath: '/research/hilbert16',
  repoUrl: 'https://github.com/henriquesuper/hilbert16-lean',
  releaseUrl: 'https://github.com/henriquesuper/hilbert16-lean/tree/v1.0.0',
  contributionsUrl: 'https://github.com/henriquesuper/hilbert16-lean/blob/v1.0.0/AI_CONTRIBUTIONS.md',
  // Zenodo, published 2026-11-30. `doi` is the version DOI (the one to cite); `conceptDoi` covers all versions.
  doi: '10.5281/zenodo.24703213',
  doiUrl: 'https://doi.org/10.5281/zenodo.24703213',
  conceptDoi: '10.5281/zenodo.24703212',
  cycles: [
    { number: 1, bracket: '[0.0034525, 0.0034545]', theorem: 'H16Num.yzC1_bracketCert' },
    { number: 2, bracket: '[0.0058762, 0.0058782]', theorem: 'H16Num.yzC2_bracketCert' },
    { number: 3, bracket: '[0.030561, 0.030581]', theorem: 'H16Num.yzC3_bracketCert' },
    { number: 4, bracket: '[0.0444261, 0.0444281]', theorem: 'H16Num.yzC4_bracketCert' },
  ],
  checks: {
    externalCheckersAccepted: 7,
    axioms: ['propext', 'Classical.choice', 'Quot.sound'],
    specialistReview: 'pending',
  },
  tags: ['Lean 4', 'Mathlib', 'Computer-checked proof', 'Dynamical systems'],
} : null;

// Printed by `cat ./research/hilbert16/status.json` in the command dock.
export const researchStatus = () => researchPreview ? ({
  project: hilbert16.slug,
  claim: hilbert16.claim,
  known_since: hilbert16.knownSince,
  status: hilbert16.status,
  release: hilbert16.release,
  limit_cycles_proved: hilbert16.cycles.length,
  external_checkers_accepted: hilbert16.checks.externalCheckersAccepted,
  specialist_review: hilbert16.checks.specialistReview,
  doi: hilbert16.doi,
  snapshot: hilbert16.snapshot,
}) : null;
