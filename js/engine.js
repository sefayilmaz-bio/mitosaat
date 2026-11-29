/**
 * MitoSaat — Exact Mitochondrial Bioinformatics & Stochastic Simulation Engine
 *
 * Verified References (ONLY verified PMIDs):
 * - Andrews et al., Nat Genet 1999, PMID 10508513 (rCRS NC_012920.1, 16,569 bp)
 * - Cree et al., Nat Genet 2008, PMID 18223651 (Maternal mtDNA oocyte bottleneck)
 * - Rossignol et al., Biochem J 2003, PMID 12534360 (Mitochondrial threshold effects)
 *
 * © 2026 Sefa Yılmaz (@sefayilmaz-bio)
 */

export const RCRS_LENGTH = 16569;

/**
 * Verified human rCRS (NC_012920.1) gene & control region coordinates
 * Reference: Andrews et al., Nat Genet 1999 (PMID 10508513)
 */
export const RCRS_FEATURES = [
  {
    id: 'D-loop',
    name: 'D-loop',
    fullName: 'Control Region (HVR1 / HVR2)',
    segments: [
      { start: 16024, end: 16569 },
      { start: 1, end: 576 },
    ],
    start: 16024,
    end: 576,
    length: 1122,
    strand: 'non-coding',
    geneClass: 'D-loop',
    color: '#D97706',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-RNR1',
    name: 'MT-RNR1',
    fullName: '12S ribosomal RNA',
    start: 648,
    end: 1601,
    length: 954,
    strand: '+',
    geneClass: 'rRNA',
    color: '#475569',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-RNR2',
    name: 'MT-RNR2',
    fullName: '16S ribosomal RNA',
    start: 1670,
    end: 3229,
    length: 1560,
    strand: '+',
    geneClass: 'rRNA',
    color: '#64748B',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-TL1',
    name: 'MT-TL1',
    fullName: 'tRNA-Leu (UUR)',
    start: 3229,
    end: 3304,
    length: 76,
    strand: '+',
    geneClass: 'tRNA',
    color: '#F59E0B',
    track: 'outer',
    radialOffset: 1,
  },
  {
    id: 'MT-ND1',
    name: 'MT-ND1',
    fullName: 'NADH Dehydrogenase Subunit 1',
    start: 3307,
    end: 4262,
    length: 956,
    strand: '+',
    geneClass: 'Complex I',
    color: '#1D4ED8',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-ND2',
    name: 'MT-ND2',
    fullName: 'NADH Dehydrogenase Subunit 2',
    start: 4470,
    end: 5511,
    length: 1042,
    strand: '+',
    geneClass: 'Complex I',
    color: '#2563EB',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-CO1',
    name: 'MT-CO1',
    fullName: 'Cytochrome c Oxidase Subunit I',
    start: 5904,
    end: 7445,
    length: 1542,
    strand: '+',
    geneClass: 'Complex IV',
    color: '#059669',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-CO2',
    name: 'MT-CO2',
    fullName: 'Cytochrome c Oxidase Subunit II',
    start: 7586,
    end: 8269,
    length: 684,
    strand: '+',
    geneClass: 'Complex IV',
    color: '#10B981',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-TK',
    name: 'MT-TK',
    fullName: 'tRNA-Lys',
    start: 8295,
    end: 8364,
    length: 70,
    strand: '+',
    geneClass: 'tRNA',
    color: '#F59E0B',
    track: 'outer',
    radialOffset: 1,
  },
  {
    id: 'MT-ATP8',
    name: 'MT-ATP8',
    fullName: 'ATP Synthase Subunit 8',
    start: 8366,
    end: 8572,
    length: 207,
    strand: '+',
    geneClass: 'Complex V',
    color: '#0D9488',
    track: 'outer',
    radialOffset: 1,
  },
  {
    id: 'MT-ATP6',
    name: 'MT-ATP6',
    fullName: 'ATP Synthase Subunit 6',
    start: 8527,
    end: 9207,
    length: 681,
    strand: '+',
    geneClass: 'Complex V',
    color: '#0F766E',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-CO3',
    name: 'MT-CO3',
    fullName: 'Cytochrome c Oxidase Subunit III',
    start: 9207,
    end: 9990,
    length: 784,
    strand: '+',
    geneClass: 'Complex IV',
    color: '#059669',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-ND3',
    name: 'MT-ND3',
    fullName: 'NADH Dehydrogenase Subunit 3',
    start: 10059,
    end: 10404,
    length: 346,
    strand: '+',
    geneClass: 'Complex I',
    color: '#1D4ED8',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-ND4L',
    name: 'MT-ND4L',
    fullName: 'NADH Dehydrogenase Subunit 4L',
    start: 10470,
    end: 10766,
    length: 297,
    strand: '+',
    geneClass: 'Complex I',
    color: '#3B82F6',
    track: 'outer',
    radialOffset: 1,
  },
  {
    id: 'MT-ND4',
    name: 'MT-ND4',
    fullName: 'NADH Dehydrogenase Subunit 4',
    start: 10760,
    end: 12137,
    length: 1378,
    strand: '+',
    geneClass: 'Complex I',
    color: '#1D4ED8',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-ND5',
    name: 'MT-ND5',
    fullName: 'NADH Dehydrogenase Subunit 5',
    start: 12337,
    end: 14148,
    length: 1812,
    strand: '+',
    geneClass: 'Complex I',
    color: '#2563EB',
    track: 'outer',
    radialOffset: 0,
  },
  {
    id: 'MT-ND6',
    name: 'MT-ND6',
    fullName: 'NADH Dehydrogenase Subunit 6',
    start: 14149,
    end: 14673,
    length: 525,
    strand: '-',
    geneClass: 'Complex I',
    color: '#1E40AF',
    track: 'inner',
    radialOffset: 0,
  },
  {
    id: 'MT-CYB',
    name: 'MT-CYB',
    fullName: 'Cytochrome b',
    start: 14747,
    end: 15887,
    length: 1141,
    strand: '+',
    geneClass: 'Complex III',
    color: '#4F46E5',
    track: 'outer',
    radialOffset: 0,
  },
];

/**
 * 4 classic human pathogenic mtDNA hotspot presets.
 * Published typical tissue threshold ranges: Rossignol et al., Biochem J 2003 (PMID 12534360).
 */
export const PATHOGENIC_HOTSPOTS = [
  {
    id: 'm.3243A>G',
    position: 3243,
    geneId: 'MT-TL1',
    shortLabel: 'm.3243A>G',
    syndromeTag: 'MELAS',
    thresholdLow: 70,
    thresholdHigh: 85,
    defaultThreshold: 78,
    defaultHeteroplasmy: 68,
    steepness: 0.24,
    residualMin: 12,
    secondaryThreshold: null,
  },
  {
    id: 'm.8344A>G',
    position: 8344,
    geneId: 'MT-TK',
    shortLabel: 'm.8344A>G',
    syndromeTag: 'MERRF',
    thresholdLow: 80,
    thresholdHigh: 90,
    defaultThreshold: 85,
    defaultHeteroplasmy: 74,
    steepness: 0.28,
    residualMin: 10,
    secondaryThreshold: null,
  },
  {
    id: 'm.8993T>G',
    position: 8993,
    geneId: 'MT-ATP6',
    shortLabel: 'm.8993T>G',
    syndromeTag: 'NARP / Leigh',
    thresholdLow: 70,
    thresholdHigh: 90,
    defaultThreshold: 70,
    defaultHeteroplasmy: 76,
    steepness: 0.21,
    residualMin: 10,
    secondaryThreshold: 90,
  },
  {
    id: 'm.11778G>A',
    position: 11778,
    geneId: 'MT-ND4',
    shortLabel: 'm.11778G>A',
    syndromeTag: 'LHON',
    thresholdLow: 60,
    thresholdHigh: 100,
    defaultThreshold: 60,
    defaultHeteroplasmy: 82,
    steepness: 0.16,
    residualMin: 24,
    secondaryThreshold: null,
  },
];

export const TISSUE_PROFILES = {
  high: { id: 'high', thresholdShift: -4, steepnessScale: 1.1 },
  standard: { id: 'standard', thresholdShift: 0, steepnessScale: 1.0 },
  low: { id: 'low', thresholdShift: 5, steepnessScale: 0.9 },
};

/**
 * Illustrative sigmoidal OXPHOS reserve curve inspired by Rossignol et al. (PMID 12534360).
 * Captures metabolic buffering below threshold T and steep bioenergetic drop above T.
 *
 * @param {number} heteroplasmyPct - Mutant heteroplasmy in [0, 100]
 * @param {number} thresholdPct - Effective biochemical threshold T in [45, 95]
 * @param {number} steepness - Logistic cliff slope (default 0.22)
 * @param {number} residualMin - Residual basal capacity floor (%)
 * @returns {number} Relative OXPHOS capacity (%) in [residualMin, 100]
 */
export function computeOxphosCapacity(
  heteroplasmyPct,
  thresholdPct = 78,
  steepness = 0.22,
  residualMin = 12
) {
  const h = Math.max(0, Math.min(100, heteroplasmyPct));
  const tEff = Math.max(40, Math.min(96, thresholdPct));
  const hMid = tEff + 4.5;
  const logistic = (x) => 1 / (1 + Math.exp(steepness * (x - hMid)));
  const l0 = logistic(0);
  const val = residualMin + (100 - residualMin) * (logistic(h) / l0);
  return Math.max(residualMin, Math.min(100, val));
}

export function getEffectiveThreshold(hotspot, tissueProfileId = 'standard') {
  const profile = TISSUE_PROFILES[tissueProfileId] || TISSUE_PROFILES.standard;
  const baseT = hotspot ? hotspot.defaultThreshold : 75;
  const effectiveT = Math.max(45, Math.min(95, baseT + profile.thresholdShift));
  const steepness = (hotspot ? hotspot.steepness : 0.22) * profile.steepnessScale;
  const residualMin = hotspot ? hotspot.residualMin : 14;
  return { effectiveT, steepness, residualMin };
}

/* =========================================================================
 * 2. EXACT WRIGHT-FISHER MATERNAL OOCYTE BOTTLENECK SIMULATOR
 *    Reference: Cree et al., Nat Genet 2008 (PMID 18223651)
 * ========================================================================= */

/**
 * Deterministic 32-bit PRNG (Mulberry32) for reproducible Monte Carlo runs.
 */
export function createSeededRng(seed) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Exact Binomial(n, p) draw via n independent Bernoulli trials.
 * Fast and mathematically exact for n <= 250.
 */
function sampleBinomialExact(n, p, rng) {
  if (p <= 0) return 0;
  if (p >= 1) return n;
  let successes = 0;
  for (let i = 0; i < n; i++) {
    if (rng() < p) successes++;
  }
  return successes;
}

function computeQuantile(sortedArr, q) {
  if (!sortedArr.length) return 0;
  const pos = (sortedArr.length - 1) * q;
  const base = Math.floor(pos);
  const rest = pos - base;
  if (sortedArr[base + 1] !== undefined) {
    return sortedArr[base] + rest * (sortedArr[base + 1] - sortedArr[base]);
  }
  return sortedArr[base];
}

/**
 * Exact Wright-Fisher analytical drift variance at generation t:
 * Var(p_t) = p0 * (1 - p0) * [1 - (1 - 1 / N_eff)^t]
 */
export function analyticalDriftVariance(p0, nEff, t) {
  return p0 * (1 - p0) * (1 - Math.pow(1 - 1 / nEff, t));
}

/**
 * Run M = 200 stochastic maternal lineages over G generations with exact binomial bottleneck sampling.
 *
 * @param {object} params
 * @param {number} params.p0Pct - Initial maternal heteroplasmy in [5, 95] (%)
 * @param {number} params.nEff - Effective mtDNA bottleneck copy number in [10, 250]
 * @param {number} params.generations - Number of generations G in [1, 10]
 * @param {number} params.thresholdPct - Clinical threshold T in [50, 95] (%)
 * @param {number} [params.ensembleCount=200] - Number of maternal lineages M
 * @param {number} [params.seed=202604] - Deterministic PRNG seed
 */
export function runWrightFisherSimulation({
  p0Pct = 40,
  nEff = 50,
  generations = 6,
  thresholdPct = 78,
  ensembleCount = 200,
  seed = 202604,
}) {
  const p0 = Math.max(0.05, Math.min(0.95, p0Pct / 100));
  const N = Math.max(10, Math.min(250, Math.round(nEff)));
  const G = Math.max(1, Math.min(10, Math.round(generations)));
  const T = Math.max(0.5, Math.min(0.95, thresholdPct / 100));
  const M = Math.max(10, Math.round(ensembleCount));

  const rng = createSeededRng(seed);
  const trajectories = new Array(M);

  for (let m = 0; m < M; m++) {
    const path = new Float64Array(G + 1);
    let p = p0;
    path[0] = p;
    for (let t = 1; t <= G; t++) {
      const k = sampleBinomialExact(N, p, rng);
      p = k / N;
      path[t] = p;
    }
    trajectories[m] = path;
  }

  // Per-generation summary statistics
  const genStats = [];
  for (let t = 0; t <= G; t++) {
    const vals = new Array(M);
    let sum = 0;
    let countAbove = 0;
    let countPurged = 0;
    let countFixed = 0;

    for (let m = 0; m < M; m++) {
      const v = trajectories[m][t];
      vals[m] = v;
      sum += v;
      if (v >= T - 1e-12) countAbove++;
      if (v <= 1e-12) countPurged++;
      if (v >= 1 - 1e-12) countFixed++;
    }

    const mean = sum / M;
    let sqDiff = 0;
    for (let m = 0; m < M; m++) {
      const d = vals[m] - mean;
      sqDiff += d * d;
    }
    const empVar = M > 1 ? sqDiff / (M - 1) : 0;
    const theoVar = analyticalDriftVariance(p0, N, t);

    vals.sort((a, b) => a - b);

    genStats.push({
      t,
      mean,
      median: computeQuantile(vals, 0.5),
      q10: computeQuantile(vals, 0.1),
      q25: computeQuantile(vals, 0.25),
      q75: computeQuantile(vals, 0.75),
      q90: computeQuantile(vals, 0.9),
      empVar,
      empSd: Math.sqrt(empVar),
      theoVar,
      theoSd: Math.sqrt(theoVar),
      countAbove,
      pctAbove: (countAbove / M) * 100,
      countPurged,
      pctPurged: (countPurged / M) * 100,
      countFixed,
      pctFixed: (countFixed / M) * 100,
    });
  }

  // Build final generation histogram: 20 uniform 5% bins covering [0, 1]
  // Note: bin 0 includes exact 0% (purged wild-type); bin 19 includes exact 100% (fixed mutant).
  const binCount = 20;
  const binWidth = 1 / binCount;
  const histogram = Array.from({ length: binCount }, (_, idx) => ({
    index: idx,
    low: idx * binWidth,
    high: (idx + 1) * binWidth,
    count: 0,
    purgedCount: 0,
    aboveCount: 0,
    pct: 0,
  }));

  for (let m = 0; m < M; m++) {
    const val = trajectories[m][G];
    const bIdx = Math.min(binCount - 1, Math.floor(val / binWidth));
    const bin = histogram[bIdx];
    bin.count++;
    if (val <= 1e-12) bin.purgedCount++;
    if (val >= T - 1e-12) bin.aboveCount++;
  }
  for (const bin of histogram) {
    bin.pct = (bin.count / M) * 100;
  }

  return {
    params: {
      p0Pct: p0 * 100,
      nEff: N,
      generations: G,
      thresholdPct: T * 100,
      ensembleCount: M,
      seed,
    },
    trajectories,
    genStats,
    finalStat: genStats[G],
    histogram,
  };
}

/* =========================================================================
 * 3. EXACT KIMURA 2-PARAMETER (K2P) MOLECULAR CLOCK ANALYZER
 * ========================================================================= */

/**
 * Selectable illustrative mtDNA substitution rates (substitutions / site / year).
 */
export const K2P_RATES = {
  hvr1: {
    id: 'hvr1',
    mu: 1.65e-7,
    labelKey: 'k2pRateHvr1',
  },
  coding: {
    id: 'coding',
    mu: 1.7e-8,
    labelKey: 'k2pRateCoding',
  },
};

/**
 * 3 realistic illustrative mtDNA sequence pairs (educational simulation presets modeled on
 * human mtDNA base composition and transition bias; NOT raw clinical patient isolates).
 */
export const K2P_PRESETS = {
  hvr1_close: {
    id: 'hvr1_close',
    defaultRateId: 'hvr1',
    seqA: `>Illustrative_HVR1_Lineage_A (360 bp)
TTCTTTCATGGGGAAGCAGATTTGGGTACCACCCAAGTATTGACTCACCCATCAACAACCGCTATGTATT
TCGTACATTACTGCCAGCCACCATGAATATTGTACGGTACCATAAATACTTGACCACCTGTAGTACATAA
AAACCCAATCCACATCAAAACCCCCTCCCCATGCTTACAAGCAAGTACAGCAATCAACCCTCAACTATCA
CACATCAACTGCAACTCCAAAGCCACCCCTCACCCACTAGGATACCAACAAACCTACCCACCCTTAACAG
TACATAGTACATAAAGCCATTTACCGTACATAGCACATTACAGTCAAATCCCTTCTCGTCCCCATGGATG
ACCCCCCTCA`,
    seqB: `>Illustrative_HVR1_Lineage_B (360 bp, 5 Ts / 0 Tv)
TTCTTTCATGGGGAAGCAGATTTGGGTACCACCCAAGTATTGACTCACCCATCAACAACCGCTATGTATT
TCGTACATTACTGCCAGCCACCATGAATATTGTACGGTACCATAAATACTTGACCACCTGTAGTACATAA
AAACCCAATCCACATCAAAACCCCCTCCCCATGCTTACAAGCAAGTACAGCAATCAACCCTCAACTATCA
CACATCAACTGCAACTCCAAAGCCACCCCTCGCCCACTAGGATACCAACAAACCTACCCACCCTTAACAG
TACATAGTACATAAAGCCATTTACCGTACATAGCACGTTACAGTCAAATCCCTTCTCGTCCTCATGGATG
ACCTCCCTCG`,
  },
  hvr1_deep: {
    id: 'hvr1_deep',
    defaultRateId: 'hvr1',
    seqA: `>Illustrative_HVR1_Clade_X (360 bp)
TTCTTTCATGGGGAAGCAGATTTGGGTACCACCCAAGTATTGACTCACCCATCAACAACCGCTATGTATT
TCGTACATTACTGCCAGCCACCATGAATATTGTACGGTACCATAAATACTTGACCACCTGTAGTACATAA
AAACCCAATCCACATCAAAACCCCCTCCCCATGCTTACAAGCAAGTACAGCAATCAACCCTCAACTATCA
CACATCAACTGCAACTCCAAAGCCACCCCTCACCCACTAGGATACCAACAAACCTACCCACCCTTAACAG
TACATAGTACATAAAGCCATTTACCGTACATAGCACATTACAGTCAAATCCCTTCTCGTCCCCATGGATG
ACCCCCCTCA`,
    seqB: `>Illustrative_HVR1_Clade_Y (360 bp, 18 Ts / 1 Tv)
TTCTTTCATGGGGAAGCAGATTTGGGTATCACCCAAGTACTGACTCACCCATCAACAACCGCTATGTACT
TCGTACATTACTGCCAGCCACCATGAATATCGTACGGTACCATAAACACTTGACCACCTGTAGTACATGA
AAACCCAACCCACATCAAAACCCCCTTCCCATGCTTACAAGCAAGTACGGCAATCAATCCTCAACTATCA
CACATCAACTGTAACTCCAAAGCCACCCCTCGCCCACTAGGATATCAACAAACCTACCCACCCTTAATAG
TACATAGTACATAAAGCCATCTACCGTACATAGCATATTACAGTCAAATCCCTTCTCGTCCTCATGGATG
ACCCCCCTAG`,
  },
  co1_coding: {
    id: 'co1_coding',
    defaultRateId: 'coding',
    seqA: `>Illustrative_MT-CO1_Segment_A (420 bp)
ATGTTCGCCGACCGTTGACTATTCTCTACAAACCACAAAGACATTGGAACACTATACCTATTATTCGGCG
CATGAGCTGGAGTCCTAGGCACAGCTCTAAGCCTCCTTATTCGAGCCGAGCTGGGCCAGCCAGGCAACCT
TCTAGGTAACGACCACATCTACAACGTTATCGTCACAGCCCATGCATTTGTAATAATCTTCTTCATAGTA
ATACCCATCATAATCGGAGGCTTTGGCAACTGACTAGTTCCCCTAATAATCGGTGCCCCCGATATGGCGT
TTCCCCGCATAAACAACATAAGCTTCTGACTCTTACCTCCCTCTCTCCTACTCCTGCTCGCATCTGCTAT
AGTGGAGGCCGGAGCAGGAACAGGTTGAACAGTCTACCCTCCCTTAGCAGGGAACTACTCCCACCCTGGA`,
    seqB: `>Illustrative_MT-CO1_Segment_B (420 bp, 3 Ts / 2 Tv)
ATGTTCGCCGACCGTTGACTATTCTCTACAAACCACAAAGACATTGGAACACTATACCTATTATTCGGCG
CATGAGCTGGAGTCCTAGGCACAGCTCTAAGCCTCCTTATTCGAGCCGAGCTGGGTCAGCCAGGCAACCT
TCTAGGTAACGACCACATCTACAACGTTATCGTCACAGCCCATGCATTTGTAATAATCTTCTTCATAGTA
ATACCCATCATAATCGGAGGCTTTGGCAACTGACTAGTTCCTCTAATAATCGGTGCCCCCGATATGGCGT
TTCCCCGCATAAACAACATAAGCTTCTGACTCTTACCTCCCTCTCTCTTACTCCTGCTCGCATCTGCTAT
AGTGGAGGCCGGAGCAGGAACAGGTTGAACAGTCTACCCTCCCTTAGCAGGGAACTACTCCCAACCTGCA`,
  },
};

const VALID_BASES = new Set(['A', 'C', 'G', 'T']);

/**
 * Strip FASTA headers (lines starting with '>') and whitespace, normalize U -> T, uppercase.
 */
export function parseSequence(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { header: '', seq: '' };
  }
  const lines = rawText.split(/\r?\n/);
  let header = '';
  const seqChunks = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('>')) {
      if (!header) header = trimmed.slice(1).trim();
      continue;
    }
    seqChunks.push(trimmed.replace(/[^A-Za-z-]/g, '').toUpperCase().replace(/U/g, 'T'));
  }
  return {
    header,
    seq: seqChunks.join(''),
  };
}

function isTransition(a, b) {
  return (
    (a === 'A' && b === 'G') ||
    (a === 'G' && b === 'A') ||
    (a === 'C' && b === 'T') ||
    (a === 'T' && b === 'C')
  );
}

/**
 * Compute exact Kimura 2-Parameter (K2P) evolutionary distance and molecular clock estimate.
 *
 * d = -0.5 * ln(1 - 2P - Q) - 0.25 * ln(1 - 2Q)
 * SE(d) = sqrt( (a^2 * P + b^2 * Q - (aP + bQ)^2) / L )
 *   where a = 1 / (1 - 2P - Q), b = 0.5 * (1 / (1 - 2P - Q) + 1 / (1 - 2Q))
 * T = d / (2 * mu)
 */
export function computeK2P(rawSeqA, rawSeqB, mu = 1.65e-7) {
  const parsedA = parseSequence(rawSeqA);
  const parsedB = parseSequence(rawSeqB);
  const seqA = parsedA.seq;
  const seqB = parsedB.seq;
  const overlapLen = Math.min(seqA.length, seqB.length);

  let L = 0;
  let skipped = 0;
  let identical = 0;
  let nTs = 0;
  let nTv = 0;
  const sites = [];

  for (let i = 0; i < overlapLen; i++) {
    const a = seqA[i];
    const b = seqB[i];
    if (!VALID_BASES.has(a) || !VALID_BASES.has(b)) {
      skipped++;
      sites.push({ pos: i + 1, a, b, type: 'skip' });
      continue;
    }
    L++;
    if (a === b) {
      identical++;
      sites.push({ pos: i + 1, a, b, type: 'match' });
    } else if (isTransition(a, b)) {
      nTs++;
      sites.push({ pos: i + 1, a, b, type: 'ts' });
    } else {
      nTv++;
      sites.push({ pos: i + 1, a, b, type: 'tv' });
    }
  }

  const lengthDiff = Math.abs(seqA.length - seqB.length);
  const safeMu = Number.isFinite(mu) && mu > 0 ? mu : 1.65e-7;

  if (L < 10) {
    return {
      status: 'too_short',
      headerA: parsedA.header,
      headerB: parsedB.header,
      lenA: seqA.length,
      lenB: seqB.length,
      overlapLen,
      lengthDiff,
      L,
      skipped,
      identical,
      nTs,
      nTv,
      P: 0,
      Q: 0,
      pRaw: 0,
      tsTvRatio: null,
      d: null,
      se: null,
      mu: safeMu,
      timeYears: null,
      ciLowYears: null,
      ciHighYears: null,
      sites,
    };
  }

  const P = nTs / L;
  const Q = nTv / L;
  const pRaw = (nTs + nTv) / L;
  const tsTvRatio = nTv > 0 ? nTs / nTv : nTs > 0 ? Infinity : 0;

  const term1 = 1 - 2 * P - Q;
  const term2 = 1 - 2 * Q;

  if (term1 <= 0 || term2 <= 0) {
    return {
      status: 'saturated',
      headerA: parsedA.header,
      headerB: parsedB.header,
      lenA: seqA.length,
      lenB: seqB.length,
      overlapLen,
      lengthDiff,
      L,
      skipped,
      identical,
      nTs,
      nTv,
      P,
      Q,
      pRaw,
      tsTvRatio,
      d: null,
      se: null,
      mu: safeMu,
      timeYears: null,
      ciLowYears: null,
      ciHighYears: null,
      sites,
    };
  }

  const dRaw = -0.5 * Math.log(term1) - 0.25 * Math.log(term2);
  const d = Math.abs(dRaw) < 1e-15 ? 0 : dRaw;

  const aCoef = 1 / term1;
  const bCoef = 0.5 * (1 / term1 + 1 / term2);
  const variance = Math.max(
    0,
    (aCoef * aCoef * P + bCoef * bCoef * Q - Math.pow(aCoef * P + bCoef * Q, 2)) / L
  );
  const se = Math.sqrt(variance);

  const timeYears = d / (2 * safeMu);
  const ciLowYears = Math.max(0, (d - 1.96 * se) / (2 * safeMu));
  const ciHighYears = (d + 1.96 * se) / (2 * safeMu);

  return {
    status: 'ok',
    headerA: parsedA.header,
    headerB: parsedB.header,
    lenA: seqA.length,
    lenB: seqB.length,
    overlapLen,
    lengthDiff,
    L,
    skipped,
    identical,
    nTs,
    nTv,
    P,
    Q,
    pRaw,
    tsTvRatio,
    d,
    se,
    mu: safeMu,
    timeYears,
    ciLowYears,
    ciHighYears,
    sites,
  };
}
