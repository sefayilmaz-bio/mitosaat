/**
 * MitoSaat — Main Application Controller (Zero-Build ES6 Module)
 * © 2026 Sefa Yılmaz (@sefayilmaz-bio)
 */

import { createTranslator } from './i18n.js';
import {
  RCRS_LENGTH,
  RCRS_FEATURES,
  PATHOGENIC_HOTSPOTS,
  K2P_PRESETS,
  K2P_RATES,
  computeOxphosCapacity,
  getEffectiveThreshold,
  runWrightFisherSimulation,
  computeK2P,
} from './engine.js';
import { RingMapCanvas, ThresholdCurveCanvas } from './canvas_ring.js';
import { BottleneckCanvas } from './canvas_bottleneck.js';

const state = {
  lang: 'tr',
  activeTab: 'ring',

  // Tab 1: rCRS Ring & Threshold
  selectedHotspotId: 'm.3243A>G',
  selectedFeatureId: 'MT-TL1',
  heteroplasmyPct: 68,
  tissueProfileId: 'standard',

  // Tab 2: Wright-Fisher Bottleneck
  p0Pct: 40,
  nEff: 50,
  generations: 6,
  thresholdPct: 78,
  seed: 202604,
  simResult: null,

  // Tab 3: K2P Molecular Clock
  k2pPresetId: 'hvr1_close',
  rateMode: 'hvr1',
  customMu: 1.65e-7,
  diffOnly: false,
  k2pResult: null,
};

let t = createTranslator(state.lang);
let ringCanvas = null;
let thresholdCanvas = null;
let bottleneckCanvas = null;

function $(id) {
  return document.getElementById(id);
}

function getSelectedHotspot() {
  return PATHOGENIC_HOTSPOTS.find((h) => h.id === state.selectedHotspotId) || null;
}

function getSelectedFeature() {
  return RCRS_FEATURES.find((f) => f.id === state.selectedFeatureId) || null;
}

function getActiveMu() {
  if (state.rateMode === 'custom') {
    return Number.isFinite(state.customMu) && state.customMu > 0 ? state.customMu : 1.65e-7;
  }
  return (K2P_RATES[state.rateMode] || K2P_RATES.hvr1).mu;
}

function formatTime(years) {
  if (!Number.isFinite(years)) return '—';
  if (years >= 1e6) {
    return `${(years / 1e6).toFixed(2)} ${t('unitMyr')}`;
  }
  if (years >= 1e3) {
    return `${(years / 1e3).toFixed(1)} ${t('unitKyr')}`;
  }
  return `${Math.round(years).toLocaleString()} ${t('unitYears')}`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =========================================================================
 * 1. STATIC & DYNAMIC TRANSLATION SYNCHRONIZATION
 * ========================================================================= */

function applyTranslations() {
  t = createTranslator(state.lang);
  document.documentElement.lang = state.lang;

  // Update all declarative data-i18n nodes
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Update language toggle visual pill
  const langBtn = $('btn-lang-toggle');
  if (langBtn) {
    langBtn.setAttribute('aria-label', t('langToggleAria'));
    langBtn.innerHTML =
      state.lang === 'tr'
        ? '<span class="lang-active">TR</span><span class="lang-sep">/</span><span>EN</span>'
        : '<span>TR</span><span class="lang-sep">/</span><span class="lang-active">EN</span>';
  }

  // Re-render dynamic panels & canvases
  renderHotspotButtons();
  renderRingInspector();
  renderThresholdMetrics();
  renderBottleneckKpis();
  renderK2PPresetButtons();
  renderK2PResults();

  ringCanvas?.render();
  thresholdCanvas?.render();
  bottleneckCanvas?.render();
}

/* =========================================================================
 * 2. TAB SWITCHING
 * ========================================================================= */

function setActiveTab(tabId) {
  state.activeTab = tabId;

  document.querySelectorAll('.seg-tab').forEach((btn) => {
    const isCurrent = btn.dataset.tab === tabId;
    btn.classList.toggle('active', isCurrent);
    btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
  });

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    const isCurrent = panel.id === `panel-${tabId}`;
    panel.classList.toggle('active', isCurrent);
    panel.hidden = !isCurrent;
  });

  ringCanvas?.setActive(tabId === 'ring');

  requestAnimationFrame(() => {
    if (tabId === 'ring') {
      ringCanvas?.resize();
      thresholdCanvas?.resize();
    } else if (tabId === 'bottleneck') {
      bottleneckCanvas?.resize();
    }
  });
}

/* =========================================================================
 * 3. TAB 1 — rCRS RING & TISSUE THRESHOLD CONTROLLER
 * ========================================================================= */

function renderHotspotButtons() {
  const container = $('hotspot-pills');
  if (!container) return;

  container.innerHTML = PATHOGENIC_HOTSPOTS.map((hs) => {
    const active = state.selectedHotspotId === hs.id;
    return `
      <button type="button" class="hotspot-pill ${active ? 'active' : ''}" data-hotspot="${hs.id}">
        <span class="hs-code">${hs.shortLabel}</span>
        <span class="hs-tag">${hs.syndromeTag}</span>
      </button>
    `;
  }).join('');

  container.querySelectorAll('.hotspot-pill').forEach((btn) => {
    btn.addEventListener('click', () => selectHotspot(btn.dataset.hotspot));
  });
}

function selectHotspot(hotspotId) {
  const hs = PATHOGENIC_HOTSPOTS.find((h) => h.id === hotspotId);
  if (!hs) return;

  state.selectedHotspotId = hs.id;
  state.selectedFeatureId = hs.geneId;
  state.heteroplasmyPct = hs.defaultHeteroplasmy;

  const slider = $('slider-heteroplasmy');
  if (slider) slider.value = String(state.heteroplasmyPct);

  syncTab1Views();
}

function selectFeature(featureId) {
  const feat = RCRS_FEATURES.find((f) => f.id === featureId);
  if (!feat) return;

  state.selectedFeatureId = feat.id;
  // If a hotspot belongs to this gene, keep or link it; otherwise switch to pure gene view
  const matchingHotspot = PATHOGENIC_HOTSPOTS.find((h) => h.geneId === feat.id);
  state.selectedHotspotId = matchingHotspot ? matchingHotspot.id : null;

  syncTab1Views();
}

function resetRingOverview() {
  state.selectedHotspotId = null;
  state.selectedFeatureId = null;
  syncTab1Views();
}

function renderRingInspector() {
  const hotspot = getSelectedHotspot();
  const feature = getSelectedFeature();

  const titleEl = $('inspector-title');
  const badgeEl = $('inspector-badge');
  const coordEl = $('inspector-coord');
  const lengthEl = $('inspector-length');
  const strandEl = $('inspector-strand');
  const classEl = $('inspector-class');
  const threshEl = $('inspector-threshold');
  const noteEl = $('inspector-mechanism');

  if (hotspot) {
    const loc = t(`hotspots.${hotspot.id}`);
    const parentGene = RCRS_FEATURES.find((f) => f.id === hotspot.geneId);
    titleEl.textContent = `${hotspot.id} (${hotspot.geneId})`;
    badgeEl.textContent = loc.phenotype;
    badgeEl.className = 'inspector-badge badge-crimson';
    coordEl.textContent = `m.${hotspot.position.toLocaleString()} (${parentGene ? `${parentGene.start.toLocaleString()}–${parentGene.end.toLocaleString()} bp` : ''})`;
    lengthEl.textContent = parentGene ? `${parentGene.length.toLocaleString()} bp` : '1 bp';
    strandEl.textContent =
      parentGene?.strand === '-' ? t('strandMinus') : t('strandPlus');
    classEl.textContent = parentGene ? t(`geneClasses.${parentGene.geneClass}`) : '—';
    threshEl.textContent = loc.thresholdText;
    noteEl.textContent = loc.mechanism;
  } else if (feature) {
    titleEl.textContent = `${feature.name} — ${feature.fullName}`;
    badgeEl.textContent = t(`geneClasses.${feature.geneClass}`);
    badgeEl.className = 'inspector-badge badge-cobalt';
    coordEl.textContent =
      feature.id === 'D-loop'
        ? '16,024–16,569 & 1–576 bp'
        : `${feature.start.toLocaleString()}–${feature.end.toLocaleString()} bp`;
    lengthEl.textContent = `${feature.length.toLocaleString()} bp`;
    strandEl.textContent =
      feature.strand === '-'
        ? t('strandMinus')
        : feature.strand === 'non-coding'
        ? t('strandNonCoding')
        : t('strandPlus');
    classEl.textContent = t(`geneClasses.${feature.geneClass}`);
    threshEl.textContent = t('generalThresholdFallback');
    noteEl.textContent = `${feature.name} (${feature.fullName}) — rCRS NC_012920.1 (${RCRS_LENGTH.toLocaleString()} bp).`;
  } else {
    titleEl.textContent = `${t('ringCenterDefaultTitle')} (${t('ringCenterDefaultSub')})`;
    badgeEl.textContent = t('ringCenterSize');
    badgeEl.className = 'inspector-badge badge-slate';
    coordEl.textContent = '1–16,569 bp';
    lengthEl.textContent = '16,569 bp';
    strandEl.textContent = `${t('ringOuterLabel')} / ${t('ringInnerLabel')}`;
    classEl.textContent = t('mtdnaOverviewClass');
    threshEl.textContent = '~60–90%';
    noteEl.textContent = t('hotspotSectionNote');
  }
}

function renderThresholdMetrics() {
  const hotspot = getSelectedHotspot();
  const { effectiveT, steepness, residualMin } = getEffectiveThreshold(
    hotspot,
    state.tissueProfileId
  );
  const cap = computeOxphosCapacity(
    state.heteroplasmyPct,
    effectiveT,
    steepness,
    residualMin
  );

  const valH = $('val-heteroplasmy');
  if (valH) valH.textContent = `${state.heteroplasmyPct}%`;

  const capEl = $('metric-oxphos-cap');
  if (capEl) capEl.textContent = `${cap.toFixed(1)}%`;

  const stateEl = $('metric-bioenergetic-state');
  if (stateEl) {
    if (state.heteroplasmyPct >= effectiveT) {
      stateEl.textContent = t('stateDeficit');
      stateEl.className = 'state-pill state-crimson';
    } else if (state.heteroplasmyPct >= effectiveT - 12) {
      stateEl.textContent = t('stateTransition');
      stateEl.className = 'state-pill state-amber';
    } else {
      stateEl.textContent = t('stateBuffered');
      stateEl.className = 'state-pill state-emerald';
    }
  }
}

function syncTab1Views() {
  const hotspot = getSelectedHotspot();
  const { effectiveT } = getEffectiveThreshold(hotspot, state.tissueProfileId);

  renderHotspotButtons();
  renderRingInspector();
  renderThresholdMetrics();

  ringCanvas?.setState({
    selectedHotspotId: state.selectedHotspotId,
    selectedFeatureId: state.selectedFeatureId,
    heteroplasmyPct: state.heteroplasmyPct,
    effectiveThreshold: effectiveT,
  });

  thresholdCanvas?.setState({
    hotspot,
    tissueProfileId: state.tissueProfileId,
    heteroplasmyPct: state.heteroplasmyPct,
  });
}

/* =========================================================================
 * 4. TAB 2 — WRIGHT-FISHER OOCYTE BOTTLENECK CONTROLLER
 * ========================================================================= */

function runAndRenderBottleneck() {
  state.simResult = runWrightFisherSimulation({
    p0Pct: state.p0Pct,
    nEff: state.nEff,
    generations: state.generations,
    thresholdPct: state.thresholdPct,
    ensembleCount: 200,
    seed: state.seed,
  });

  // Sync slider labels
  $('val-p0').textContent = `${state.p0Pct}%`;
  $('val-neff').textContent = `${state.nEff}`;
  $('val-gen').textContent = `${state.generations}`;
  $('val-threshold').textContent = `${state.thresholdPct}%`;
  $('seed-display').textContent = `#${state.seed}`;

  renderBottleneckKpis();
  bottleneckCanvas?.setSimulation(state.simResult);
}

function renderBottleneckKpis() {
  const sim = state.simResult;
  if (!sim) return;
  const f = sim.finalStat;

  $('kpi-above-val').textContent = `${f.pctAbove.toFixed(1)}%`;
  $('kpi-above-sub').textContent = `${f.countAbove} / ${sim.params.ensembleCount} (${t('kpiSubOf200')})`;

  $('kpi-purged-val').textContent = `${f.pctPurged.toFixed(1)}%`;
  $('kpi-purged-sub').textContent = `${f.countPurged} / ${sim.params.ensembleCount} • ${t('kpiFixedMutant')}: ${f.pctFixed.toFixed(1)}%`;

  $('kpi-sd-val').textContent = `${(f.theoSd * 100).toFixed(1)}% / ${(f.empSd * 100).toFixed(1)}%`;
  $('kpi-sd-sub').textContent = `${t('kpiTheoretical')} σ = ${(f.theoSd * 100).toFixed(2)}% • ${t('kpiEmpirical')} s = ${(f.empSd * 100).toFixed(2)}%`;

  $('kpi-median-val').textContent = `${(f.median * 100).toFixed(1)}%`;
  $('kpi-median-sub').textContent = `10–90%: ${(f.q10 * 100).toFixed(1)}% – ${(f.q90 * 100).toFixed(1)}%`;
}

/* =========================================================================
 * 5. TAB 3 — KIMURA 2-PARAMETER (K2P) MOLECULAR CLOCK CONTROLLER
 * ========================================================================= */

function renderK2PPresetButtons() {
  const container = $('k2p-preset-buttons');
  if (!container) return;

  container.innerHTML = Object.keys(K2P_PRESETS)
    .map((id) => {
      const active = state.k2pPresetId === id;
      return `
        <button type="button" class="preset-chip ${active ? 'active' : ''}" data-preset="${id}">
          ${escapeHtml(t(`presetsK2P.${id}`))}
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('.preset-chip').forEach((btn) => {
    btn.addEventListener('click', () => loadK2PPreset(btn.dataset.preset));
  });
}

function loadK2PPreset(presetId) {
  const preset = K2P_PRESETS[presetId];
  if (!preset) return;
  state.k2pPresetId = presetId;
  state.rateMode = preset.defaultRateId;

  const rateSelect = $('select-k2p-rate');
  if (rateSelect) rateSelect.value = state.rateMode;
  const customWrap = $('custom-mu-wrap');
  if (customWrap) customWrap.hidden = state.rateMode !== 'custom';

  $('textarea-seq-a').value = preset.seqA;
  $('textarea-seq-b').value = preset.seqB;

  renderK2PPresetButtons();
  runK2PAnalysis();
}

function runK2PAnalysis() {
  const rawA = $('textarea-seq-a').value;
  const rawB = $('textarea-seq-b').value;
  const mu = getActiveMu();

  state.k2pResult = computeK2P(rawA, rawB, mu);
  renderK2PResults();
}

function renderK2PResults() {
  const res = state.k2pResult;
  if (!res) return;

  const alertBox = $('k2p-alert');
  alertBox.hidden = true;
  alertBox.innerHTML = '';

  $('kpi-k2p-sites').textContent = res.L.toLocaleString();
  $('kpi-k2p-sites-sub').textContent = `${t('kpiSkippedSites')}: ${res.skipped}`;

  $('kpi-k2p-ts').textContent = `${res.nTs} (${(res.P * 100).toFixed(2)}%)`;
  $('kpi-k2p-tv').textContent = `${res.nTv} (${(res.Q * 100).toFixed(2)}%)`;

  if (res.status === 'too_short') {
    alertBox.hidden = false;
    alertBox.className = 'k2p-alert alert-amber';
    alertBox.innerHTML = `<strong>${escapeHtml(t('k2pTooShortMsg'))}</strong>`;
    $('kpi-k2p-d').textContent = '—';
    $('kpi-k2p-d-sub').textContent = `${t('kpiRawP')}: —`;
    $('kpi-k2p-tstv').textContent = '—';
    $('kpi-k2p-time').textContent = '—';
    $('kpi-k2p-time-sub').textContent = `${t('kpiCi95')}: —`;
  } else if (res.status === 'saturated') {
    alertBox.hidden = false;
    alertBox.className = 'k2p-alert alert-crimson';
    alertBox.innerHTML = `<strong>${escapeHtml(t('k2pSaturatedTitle'))}:</strong> ${escapeHtml(t('k2pSaturatedMsg'))}`;
    $('kpi-k2p-d').textContent = '∞ / N/A';
    $('kpi-k2p-d-sub').textContent = `${t('kpiRawP')}: ${(res.pRaw * 100).toFixed(2)}%`;
    $('kpi-k2p-tstv').textContent =
      res.tsTvRatio === Infinity ? '∞' : Number.isFinite(res.tsTvRatio) ? res.tsTvRatio.toFixed(2) : '—';
    $('kpi-k2p-time').textContent = '—';
    $('kpi-k2p-time-sub').textContent = `${t('kpiCi95')}: —`;
  } else {
    $('kpi-k2p-d').textContent = `${res.d.toFixed(5)} ± ${res.se.toFixed(5)}`;
    $('kpi-k2p-d-sub').textContent = `${t('kpiRawP')}: ${(res.pRaw * 100).toFixed(3)}%`;

    $('kpi-k2p-tstv').textContent =
      res.tsTvRatio === Infinity
        ? `∞ (${res.nTs}:0)`
        : res.nTs === 0 && res.nTv === 0
        ? '0:0'
        : `${res.tsTvRatio.toFixed(2)} (${res.nTs}:${res.nTv})`;

    $('kpi-k2p-time').textContent = formatTime(res.timeYears);
    $('kpi-k2p-time-sub').textContent = `${t('kpiCi95')}: ${formatTime(res.ciLowYears)} – ${formatTime(res.ciHighYears)}`;
  }

  renderAlignmentStrip(res);
}

function renderAlignmentStrip(res) {
  const container = $('k2p-alignment-strip');
  if (!container) return;

  if (!res.sites.length) {
    container.innerHTML = `<div class="align-empty">${escapeHtml(t('k2pTooShortMsg'))}</div>`;
    return;
  }

  const displaySites = state.diffOnly
    ? res.sites.filter((s) => s.type !== 'match')
    : res.sites.slice(0, 600);

  if (state.diffOnly && displaySites.length === 0) {
    container.innerHTML = `<div class="align-empty align-ok">${escapeHtml(t('alignmentAllMatches'))}</div>`;
    return;
  }

  const chunkSize = 60;
  const blocks = [];

  for (let offset = 0; offset < displaySites.length; offset += chunkSize) {
    const chunk = displaySites.slice(offset, offset + chunkSize);
    const startPos = chunk[0].pos;
    const endPos = chunk[chunk.length - 1].pos;

    let rowA = '';
    let rowMid = '';
    let rowB = '';

    for (const s of chunk) {
      if (s.type === 'ts') {
        rowA += `<span class="nt-ts" title="pos ${s.pos}: ${s.a}→${s.b} (Ts)">${escapeHtml(s.a)}</span>`;
        rowMid += `<span class="nt-ts-mark" title="Transition">s</span>`;
        rowB += `<span class="nt-ts" title="pos ${s.pos}: ${s.a}→${s.b} (Ts)">${escapeHtml(s.b)}</span>`;
      } else if (s.type === 'tv') {
        rowA += `<span class="nt-tv" title="pos ${s.pos}: ${s.a}→${s.b} (Tv)">${escapeHtml(s.a)}</span>`;
        rowMid += `<span class="nt-tv-mark" title="Transversion">v</span>`;
        rowB += `<span class="nt-tv" title="pos ${s.pos}: ${s.a}→${s.b} (Tv)">${escapeHtml(s.b)}</span>`;
      } else if (s.type === 'skip') {
        rowA += `<span class="nt-skip" title="pos ${s.pos}: skipped">${escapeHtml(s.a)}</span>`;
        rowMid += `<span class="nt-skip">·</span>`;
        rowB += `<span class="nt-skip" title="pos ${s.pos}: skipped">${escapeHtml(s.b)}</span>`;
      } else {
        rowA += `<span class="nt-match">${escapeHtml(s.a)}</span>`;
        rowMid += `<span class="nt-pipe">|</span>`;
        rowB += `<span class="nt-match">${escapeHtml(s.b)}</span>`;
      }
    }

    blocks.push(`
      <div class="align-block">
        <div class="align-pos">bp ${startPos}–${endPos}</div>
        <div class="align-row"><span class="align-lbl">A</span><code>${rowA}</code></div>
        <div class="align-row"><span class="align-lbl"> </span><code>${rowMid}</code></div>
        <div class="align-row"><span class="align-lbl">B</span><code>${rowB}</code></div>
      </div>
    `);
  }

  container.innerHTML = blocks.join('');
}

/* =========================================================================
 * 6. 1-CLICK JSON EXPORT OF ACTIVE SIMULATION RESULTS
 * ========================================================================= */

function exportActiveResultsJson() {
  const hotspot = getSelectedHotspot();
  const feature = getSelectedFeature();
  const { effectiveT, steepness, residualMin } = getEffectiveThreshold(
    hotspot,
    state.tissueProfileId
  );

  const payload = {
    application: 'MitoSaat',
    author: 'Sefa Yılmaz (@sefayilmaz-bio)',
    exportedAt: new Date().toISOString(),
    language: state.lang,
    activeWorkspaceTab: state.activeTab,
    disclaimer: t('disclaimerText'),
    verifiedReferences: [
      { pmid: '10508513', citation: 'Andrews et al., Nat Genet 1999 (rCRS NC_012920.1, 16,569 bp)' },
      { pmid: '18223651', citation: 'Cree et al., Nat Genet 2008 (Maternal mtDNA oocyte bottleneck)' },
      { pmid: '12534360', citation: 'Rossignol et al., Biochem J 2003 (Mitochondrial threshold effects)' },
    ],
    ringAndThreshold: {
      genomeReference: 'NC_012920.1',
      genomeLengthBp: RCRS_LENGTH,
      selectedHotspot: hotspot ? hotspot.id : null,
      selectedFeature: feature ? { id: feature.id, start: feature.start, end: feature.end, strand: feature.strand } : null,
      heteroplasmyPct: state.heteroplasmyPct,
      tissueProfile: state.tissueProfileId,
      effectiveThresholdPct: effectiveT,
      illustrativeOxphosCapacityPct: Number(
        computeOxphosCapacity(state.heteroplasmyPct, effectiveT, steepness, residualMin).toFixed(2)
      ),
    },
    wrightFisherBottleneck: state.simResult
      ? {
          params: state.simResult.params,
          finalGenerationSummary: {
            generation: state.simResult.finalStat.t,
            pctCrossingThreshold: Number(state.simResult.finalStat.pctAbove.toFixed(2)),
            countCrossingThreshold: state.simResult.finalStat.countAbove,
            pctPurgedWildType: Number(state.simResult.finalStat.pctPurged.toFixed(2)),
            countPurgedWildType: state.simResult.finalStat.countPurged,
            pctFixedMutant: Number(state.simResult.finalStat.pctFixed.toFixed(2)),
            empiricalMedianPct: Number((state.simResult.finalStat.median * 100).toFixed(2)),
            empiricalQ10Pct: Number((state.simResult.finalStat.q10 * 100).toFixed(2)),
            empiricalQ90Pct: Number((state.simResult.finalStat.q90 * 100).toFixed(2)),
            analyticalSdPct: Number((state.simResult.finalStat.theoSd * 100).toFixed(3)),
            empiricalSdPct: Number((state.simResult.finalStat.empSd * 100).toFixed(3)),
          },
          perGenerationStats: state.simResult.genStats.map((g) => ({
            t: g.t,
            medianPct: Number((g.median * 100).toFixed(2)),
            q10Pct: Number((g.q10 * 100).toFixed(2)),
            q90Pct: Number((g.q90 * 100).toFixed(2)),
            analyticalVar: Number(g.theoVar.toFixed(6)),
            empiricalVar: Number(g.empVar.toFixed(6)),
            pctAboveThreshold: Number(g.pctAbove.toFixed(2)),
            pctPurged: Number(g.pctPurged.toFixed(2)),
          })),
        }
      : null,
    k2pMolecularClock: state.k2pResult
      ? {
          status: state.k2pResult.status,
          presetId: state.k2pPresetId,
          alignedValidSitesL: state.k2pResult.L,
          skippedSites: state.k2pResult.skipped,
          transitionsTs: state.k2pResult.nTs,
          transversionsTv: state.k2pResult.nTv,
          proportionP: Number(state.k2pResult.P.toFixed(6)),
          proportionQ: Number(state.k2pResult.Q.toFixed(6)),
          rawPDistance: Number(state.k2pResult.pRaw.toFixed(6)),
          k2pDistanceD: state.k2pResult.d !== null ? Number(state.k2pResult.d.toFixed(6)) : null,
          k2pStandardError: state.k2pResult.se !== null ? Number(state.k2pResult.se.toFixed(6)) : null,
          substitutionRateMuPerYear: state.k2pResult.mu,
          estimatedDivergenceYears:
            state.k2pResult.timeYears !== null ? Math.round(state.k2pResult.timeYears) : null,
          approxCi95Years:
            state.k2pResult.ciLowYears !== null
              ? [Math.round(state.k2pResult.ciLowYears), Math.round(state.k2pResult.ciHighYears)]
              : null,
        }
      : null,
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
  a.href = url;
  a.download = `mitosaat-${state.activeTab}-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  // Brief confirmation toast
  const toast = $('toast-banner');
  if (toast) {
    toast.textContent = t('exportSuccess');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }
}

/* =========================================================================
 * 7. BOOTSTRAP & EVENT WIRING
 * ========================================================================= */

function init() {
  // Initialize Canvases
  ringCanvas = new RingMapCanvas($('canvas-ring'), $('tooltip-ring'), {
    getTranslator: () => t,
    onSelectHotspot: (id) => selectHotspot(id),
    onSelectFeature: (id) => selectFeature(id),
  });

  thresholdCanvas = new ThresholdCurveCanvas($('canvas-threshold'), {
    getTranslator: () => t,
    onScrubHeteroplasmy: (h) => {
      state.heteroplasmyPct = h;
      const slider = $('slider-heteroplasmy');
      if (slider) slider.value = String(h);
      syncTab1Views();
    },
  });

  bottleneckCanvas = new BottleneckCanvas($('canvas-bottleneck'), $('tooltip-bottleneck'), {
    getTranslator: () => t,
  });

  // Top Header controls
  $('btn-lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'tr' ? 'en' : 'tr';
    applyTranslations();
  });

  $('btn-export-json').addEventListener('click', exportActiveResultsJson);

  // Segmented Workspace Tabs
  document.querySelectorAll('.seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  // Tab 1 Controls
  $('slider-heteroplasmy').addEventListener('input', (e) => {
    state.heteroplasmyPct = Number(e.target.value);
    syncTab1Views();
  });

  $('select-tissue-profile').addEventListener('change', (e) => {
    state.tissueProfileId = e.target.value;
    syncTab1Views();
  });

  $('btn-reset-ring').addEventListener('click', resetRingOverview);

  $('btn-send-bottleneck').addEventListener('click', () => {
    const hotspot = getSelectedHotspot();
    const { effectiveT } = getEffectiveThreshold(hotspot, state.tissueProfileId);
    state.p0Pct = Math.max(5, Math.min(95, Math.round(state.heteroplasmyPct)));
    state.thresholdPct = Math.max(50, Math.min(95, Math.round(effectiveT)));
    $('slider-p0').value = String(state.p0Pct);
    $('slider-threshold').value = String(state.thresholdPct);
    runAndRenderBottleneck();
    setActiveTab('bottleneck');
  });

  // Tab 2 Controls
  $('slider-p0').addEventListener('input', (e) => {
    state.p0Pct = Number(e.target.value);
    runAndRenderBottleneck();
  });
  $('slider-neff').addEventListener('input', (e) => {
    state.nEff = Number(e.target.value);
    runAndRenderBottleneck();
  });
  $('slider-gen').addEventListener('input', (e) => {
    state.generations = Number(e.target.value);
    runAndRenderBottleneck();
  });
  $('slider-threshold').addEventListener('input', (e) => {
    state.thresholdPct = Number(e.target.value);
    runAndRenderBottleneck();
  });

  $('btn-resimulate').addEventListener('click', () => {
    state.seed = Math.floor(100000 + Math.random() * 899999);
    runAndRenderBottleneck();
  });

  document.querySelectorAll('[data-wf-threshold]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = Number(btn.dataset.wfThreshold);
      state.thresholdPct = Math.max(50, Math.min(95, val));
      $('slider-threshold').value = String(state.thresholdPct);
      runAndRenderBottleneck();
    });
  });

  // Tab 3 Controls
  $('select-k2p-rate').addEventListener('change', (e) => {
    state.rateMode = e.target.value;
    $('custom-mu-wrap').hidden = state.rateMode !== 'custom';
    runK2PAnalysis();
  });

  $('input-custom-mu').addEventListener('input', (e) => {
    const parsed = Number(e.target.value);
    if (Number.isFinite(parsed) && parsed > 0) {
      state.customMu = parsed;
      runK2PAnalysis();
    }
  });

  let k2pDebounce = null;
  const onSeqEdit = () => {
    state.k2pPresetId = null;
    renderK2PPresetButtons();
    clearTimeout(k2pDebounce);
    k2pDebounce = setTimeout(runK2PAnalysis, 180);
  };
  $('textarea-seq-a').addEventListener('input', onSeqEdit);
  $('textarea-seq-b').addEventListener('input', onSeqEdit);

  $('btn-analyze-k2p').addEventListener('click', runK2PAnalysis);
  $('btn-swap-seq').addEventListener('click', () => {
    const a = $('textarea-seq-a').value;
    $('textarea-seq-a').value = $('textarea-seq-b').value;
    $('textarea-seq-b').value = a;
    runK2PAnalysis();
  });

  $('chk-diff-only').addEventListener('change', (e) => {
    state.diffOnly = e.target.checked;
    if (state.k2pResult) renderAlignmentStrip(state.k2pResult);
  });

  // Initial state hydration
  applyTranslations();
  syncTab1Views();
  runAndRenderBottleneck();
  loadK2PPreset('hvr1_close');
  setActiveTab('ring');
}

document.addEventListener('DOMContentLoaded', init);
