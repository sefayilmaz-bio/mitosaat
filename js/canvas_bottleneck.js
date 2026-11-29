/**
 * MitoSaat — High-DPI Wright–Fisher Maternal Oocyte Bottleneck Canvas
 * Multi-generation stochastic trajectory fan (M = 200 lineages) +
 * 10–90% quantile band + analytical ±1σ guide + final-generation outcome histogram
 *
 * Reference: Cree et al., Nat Genet 2008 (PMID 18223651)
 * © 2026 Sefa Yılmaz (@sefayilmaz-bio)
 */

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export class BottleneckCanvas {
  constructor(canvas, tooltipEl, { getTranslator }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tooltipEl = tooltipEl;
    this.t = getTranslator;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.sim = null;
    this.layout = null;

    this.hoverState = null; // { zone: 'fan', gen } | { zone: 'hist', binIdx }
    this.resizeRafId = null;

    this._bindEvents();
    this._initResizeObserver();
    this.resize();
  }

  setSimulation(simResult) {
    this.sim = simResult;
    this.render();
  }

  _initResizeObserver() {
    if (typeof ResizeObserver === 'undefined') return;
    this.resizeObserver = new ResizeObserver(() => {
      if (this.resizeRafId) cancelAnimationFrame(this.resizeRafId);
      this.resizeRafId = requestAnimationFrame(() => {
        this.resizeRafId = null;
        this.resize();
      });
    });
    if (this.canvas.parentElement) {
      this.resizeObserver.observe(this.canvas.parentElement);
    }
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    if (rect.width < 20) return;

    this.width = rect.width;
    this.height = rect.width < 560 ? 340 : 400;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    this.render();
  }

  _bindEvents() {
    this.canvas.addEventListener('mousemove', (e) => this._handleMove(e));
    this.canvas.addEventListener('mouseleave', () => {
      this.hoverState = null;
      this._hideTooltip();
      this.render();
    });
  }

  _handleMove(e) {
    if (!this.sim || !this.layout) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const { fan, hist } = this.layout;
    const G = this.sim.params.generations;

    // 1. Check trajectory fan region
    if (
      x >= fan.left - 8 &&
      x <= fan.left + fan.width + 8 &&
      y >= fan.top &&
      y <= fan.top + fan.height
    ) {
      const frac = Math.max(0, Math.min(1, (x - fan.left) / fan.width));
      const gen = Math.round(frac * G);
      this.hoverState = { zone: 'fan', gen };
      this._showFanTooltip(gen, x, y);
      this.render();
      return;
    }

    // 2. Check histogram region
    if (
      x >= hist.left &&
      x <= hist.left + hist.width + 6 &&
      y >= hist.top &&
      y <= hist.top + hist.height
    ) {
      const fracY = 1 - Math.max(0, Math.min(1, (y - hist.top) / hist.height));
      const binCount = this.sim.histogram.length;
      const binIdx = Math.min(binCount - 1, Math.floor(fracY * binCount));
      this.hoverState = { zone: 'hist', binIdx };
      this._showHistTooltip(binIdx, x, y);
      this.render();
      return;
    }

    this.hoverState = null;
    this._hideTooltip();
    this.render();
  }

  _positionTooltip(x, y) {
    if (!this.tooltipEl) return;
    const pad = 14;
    const ttW = this.tooltipEl.offsetWidth || 225;
    const ttH = this.tooltipEl.offsetHeight || 110;
    let left = x + pad;
    let top = y - ttH / 2;
    if (left + ttW > this.width - 8) left = Math.max(8, x - ttW - pad);
    if (top < 8) top = 8;
    if (top + ttH > this.height - 8) top = Math.max(8, this.height - ttH - 8);
    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }

  _showFanTooltip(gen, x, y) {
    if (!this.tooltipEl || !this.sim) return;
    const t = this.t();
    const stat = this.sim.genStats[gen];
    if (!stat) return;

    this.tooltipEl.innerHTML = `
      <div class="tt-title">${t('bottleneckHoverGen')} t = ${gen}</div>
      <div class="tt-row"><span>${t('bottleneckHoverMedian')}:</span><strong>${(stat.median * 100).toFixed(1)}%</strong></div>
      <div class="tt-row"><span>${t('bottleneckHoverBand')}:</span><strong>${(stat.q10 * 100).toFixed(1)}% – ${(stat.q90 * 100).toFixed(1)}%</strong></div>
      <div class="tt-row"><span>${t('bottleneckHoverSd')}:</span><strong>${(stat.theoSd * 100).toFixed(1)}% / ${(stat.empSd * 100).toFixed(1)}%</strong></div>
      <div class="tt-row"><span>${t('bottleneckHoverAbove')}:</span><strong class="tt-crimson">${stat.pctAbove.toFixed(1)}% (${stat.countAbove})</strong></div>
      <div class="tt-row"><span>${t('bottleneckHoverPurged')}:</span><strong class="tt-emerald">${stat.pctPurged.toFixed(1)}% (${stat.countPurged})</strong></div>
    `;
    this.tooltipEl.classList.add('visible');
    this._positionTooltip(x, y);
  }

  _showHistTooltip(binIdx, x, y) {
    if (!this.tooltipEl || !this.sim) return;
    const t = this.t();
    const bin = this.sim.histogram[binIdx];
    if (!bin) return;

    const lo = Math.round(bin.low * 100);
    const hi = Math.round(bin.high * 100);
    const extraPurged =
      bin.purgedCount > 0
        ? `<div class="tt-row"><span>${t('bottleneckHoverPurged')}:</span><strong class="tt-emerald">${bin.purgedCount} (${((bin.purgedCount / this.sim.params.ensembleCount) * 100).toFixed(1)}%)</strong></div>`
        : '';

    this.tooltipEl.innerHTML = `
      <div class="tt-title">${t('bottleneckHoverBin')}: ${lo}%–${hi}%</div>
      <div class="tt-row"><span>${t('bottleneckHoverCount')}:</span><strong>${bin.count} / ${this.sim.params.ensembleCount} (${bin.pct.toFixed(1)}%)</strong></div>
      ${extraPurged}
    `;
    this.tooltipEl.classList.add('visible');
    this._positionTooltip(x, y);
  }

  _hideTooltip() {
    if (this.tooltipEl) this.tooltipEl.classList.remove('visible');
  }

  render() {
    if (!this.width || !this.height || !this.sim) return;
    const ctx = this.ctx;
    const t = this.t();

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.width, this.height);

    const { params, trajectories, genStats, histogram, finalStat } = this.sim;
    const G = params.generations;
    const T = params.thresholdPct / 100;
    const p0 = params.p0Pct / 100;

    const padTop = 30;
    const padBottom = 46;
    const padLeft = 52;
    const padRight = 18;
    const gap = this.width < 560 ? 18 : 26;

    const usableW = Math.max(180, this.width - padLeft - padRight - gap);
    const histRatio = this.width < 560 ? 0.3 : 0.26;
    const fanW = usableW * (1 - histRatio);
    const histW = usableW * histRatio;
    const plotH = Math.max(120, this.height - padTop - padBottom);

    const fan = { left: padLeft, top: padTop, width: fanW, height: plotH };
    const hist = { left: padLeft + fanW + gap, top: padTop, width: histW, height: plotH };
    this.layout = { fan, hist };

    const xGen = (gen) => fan.left + (G > 0 ? (gen / G) * fan.width : 0);
    const yProb = (p) => fan.top + (1 - Math.max(0, Math.min(1, p))) * fan.height;

    // 1. Threshold risk background band (T to 100%) across both fan & histogram
    const yT = yProb(T);
    ctx.fillStyle = 'rgba(220, 38, 38, 0.055)';
    ctx.fillRect(fan.left, fan.top, fan.width, yT - fan.top);
    ctx.fillRect(hist.left, hist.top, hist.width, yT - hist.top);

    // 2. Horizontal grid lines & Y-axis percentage labels
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';

    for (let pct = 0; pct <= 100; pct += 20) {
      const py = yProb(pct / 100);
      ctx.beginPath();
      ctx.moveTo(fan.left, py);
      ctx.lineTo(fan.left + fan.width, py);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(hist.left, py);
      ctx.lineTo(hist.left + hist.width, py);
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${pct}%`, fan.left - 8, py);
    }

    // Vertical generation grid lines
    const genStep = G > 8 && fan.width < 320 ? 2 : 1;
    for (let g = 0; g <= G; g++) {
      const px = xGen(g);
      ctx.beginPath();
      ctx.moveTo(px, fan.top);
      ctx.lineTo(px, fan.top + fan.height);
      ctx.strokeStyle = g === 0 || g === G ? '#CBD5E1' : '#F1F5F9';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (g % genStep === 0 || g === G) {
        ctx.fillStyle = '#64748B';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(`G${g}`, px, fan.top + fan.height + 7);
      }
    }

    // 3. Draw 200 individual stochastic maternal lineage trajectories
    ctx.save();
    ctx.lineWidth = 1;
    for (let m = 0; m < trajectories.length; m++) {
      const path = trajectories[m];
      const endVal = path[G];
      if (endVal >= T - 1e-12) {
        ctx.strokeStyle = 'rgba(220, 38, 38, 0.22)';
      } else if (endVal <= 1e-12) {
        ctx.strokeStyle = 'rgba(5, 150, 105, 0.26)';
      } else {
        ctx.strokeStyle = 'rgba(29, 78, 216, 0.16)';
      }

      ctx.beginPath();
      for (let g = 0; g <= G; g++) {
        const px = xGen(g);
        const py = yProb(path[g]);
        if (g === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();

    // 4. Shaded 10%–90% Empirical Quantile Band
    ctx.save();
    ctx.beginPath();
    for (let g = 0; g <= G; g++) {
      const px = xGen(g);
      const py = yProb(genStats[g].q90);
      if (g === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    for (let g = G; g >= 0; g--) {
      const px = xGen(g);
      const py = yProb(genStats[g].q10);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(29, 78, 216, 0.14)';
    ctx.fill();

    // Crisp q10 & q90 boundary curves
    ctx.strokeStyle = 'rgba(29, 78, 216, 0.65)';
    ctx.lineWidth = 1.5;
    for (const key of ['q90', 'q10']) {
      ctx.beginPath();
      for (let g = 0; g <= G; g++) {
        const px = xGen(g);
        const py = yProb(genStats[g][key]);
        if (g === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();

    // 5. Analytical p0 ± 1σ Wright-Fisher theoretical drift envelope (amber dashed)
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1.6;
    for (const sign of [1, -1]) {
      ctx.beginPath();
      for (let g = 0; g <= G; g++) {
        const bound = Math.max(0, Math.min(1, p0 + sign * genStats[g].theoSd));
        const px = xGen(g);
        const py = yProb(bound);
        if (g === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();

    // 6. Empirical median trajectory (bold slate-indigo)
    ctx.save();
    ctx.beginPath();
    for (let g = 0; g <= G; g++) {
      const px = xGen(g);
      const py = yProb(genStats[g].median);
      if (g === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Nodes on median
    for (let g = 0; g <= G; g++) {
      const px = xGen(g);
      const py = yProb(genStats[g].median);
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#0F172A';
      ctx.stroke();
    }
    ctx.restore();

    // 7. Prominent Clinical Threshold Horizontal Line T across fan + histogram
    ctx.save();
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(fan.left, yT);
    ctx.lineTo(fan.left + fan.width, yT);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(hist.left, yT);
    ctx.lineTo(hist.left + hist.width, yT);
    ctx.stroke();
    ctx.setLineDash([]);

    // Threshold badge pill on left of fan
    const tText = `${t('legendThresholdLine')} = ${params.thresholdPct.toFixed(0)}%`;
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    const tw = ctx.measureText(tText).width + 10;
    const pillY = Math.max(fan.top + 2, yT - 21);
    drawRoundedRect(ctx, fan.left + 6, pillY, tw, 17, 4);
    ctx.fillStyle = '#FEF2F2';
    ctx.fill();
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#B91C1C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tText, fan.left + 6 + tw / 2, pillY + 8.5);
    ctx.restore();

    // 8. Hover vertical crosshair on fan
    if (this.hoverState && this.hoverState.zone === 'fan') {
      const gx = xGen(this.hoverState.gen);
      ctx.save();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.38)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(gx, fan.top);
      ctx.lineTo(gx, fan.top + fan.height);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 9. Right-Hand Final Generation (t = G) Horizontal Probability Histogram
    const maxBinPct = Math.max(15, ...histogram.map((b) => b.pct));
    const binCount = histogram.length;
    const barSlotH = hist.height / binCount;

    for (let i = 0; i < binCount; i++) {
      const bin = histogram[i];
      const yBottom = yProb(bin.low);
      const yTop = yProb(bin.high);
      const bh = Math.max(2, yBottom - yTop - 2);
      const bw = (bin.pct / maxBinPct) * (hist.width - 6);
      const isHovered =
        this.hoverState &&
        this.hoverState.zone === 'hist' &&
        this.hoverState.binIdx === i;

      // Determine bar fill based on clinical threshold and wild-type purging
      let fill = '#3B82F6';
      if (bin.low >= T - 1e-9 || (bin.aboveCount > 0 && bin.aboveCount >= bin.count / 2)) {
        fill = '#DC2626';
      } else if (i === 0 && bin.purgedCount > 0) {
        fill = '#059669';
      }

      if (bw > 0.5) {
        ctx.save();
        drawRoundedRect(ctx, hist.left + 1, yTop + 1, Math.max(2, bw), bh, 2.5);
        ctx.fillStyle = fill;
        ctx.globalAlpha = isHovered ? 1 : 0.84;
        ctx.fill();
        if (isHovered) {
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Histogram X-axis ticks (0% and max%)
    ctx.fillStyle = '#64748B';
    ctx.font = '500 9.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('0%', hist.left, hist.top + hist.height + 7);
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.ceil(maxBinPct)}%`, hist.left + hist.width, hist.top + hist.height + 7);

    // Compact outcome summary badges above histogram (never colliding with bars)
    ctx.save();
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    const aboveBadge = `≥T: ${finalStat.pctAbove.toFixed(0)}%`;
    const purgedBadge = `0%: ${finalStat.pctPurged.toFixed(0)}%`;
    const wAbove = ctx.measureText(aboveBadge).width + 8;
    const wPurged = ctx.measureText(purgedBadge).width + 8;

    if (wAbove + wPurged + 6 <= hist.width) {
      drawRoundedRect(ctx, hist.left, 6, wAbove, 18, 4);
      ctx.fillStyle = '#FEE2E2';
      ctx.fill();
      ctx.fillStyle = '#B91C1C';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(aboveBadge, hist.left + wAbove / 2, 15);

      const px = hist.left + wAbove + 5;
      drawRoundedRect(ctx, px, 6, wPurged, 18, 4);
      ctx.fillStyle = '#D1FAE5';
      ctx.fill();
      ctx.fillStyle = '#047857';
      ctx.fillText(purgedBadge, px + wPurged / 2, 15);
    } else {
      ctx.fillStyle = '#B91C1C';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(aboveBadge, hist.left, 15);
    }
    ctx.restore();

    // 10. Crisp Axes Frames & Titles
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;

    // Fan axes
    ctx.beginPath();
    ctx.moveTo(fan.left, fan.top);
    ctx.lineTo(fan.left, fan.top + fan.height);
    ctx.lineTo(fan.left + fan.width, fan.top + fan.height);
    ctx.stroke();

    // Histogram axes
    ctx.beginPath();
    ctx.moveTo(hist.left, hist.top);
    ctx.lineTo(hist.left, hist.top + hist.height);
    ctx.lineTo(hist.left + hist.width, hist.top + hist.height);
    ctx.stroke();

    // Axis captions
    ctx.fillStyle = '#334155';
    ctx.font = '600 10.5px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(t('axisGeneration'), fan.left + fan.width / 2, this.height - 4);
    ctx.fillText(t('axisFinalDist'), hist.left + hist.width / 2, this.height - 4);

    ctx.save();
    ctx.translate(12, fan.top + fan.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(t('axisHeteroplasmyPct'), 0, 0);
    ctx.restore();

    ctx.restore();
  }
}
