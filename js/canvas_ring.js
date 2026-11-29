/**
 * MitoSaat — High-DPI Circular 16,569 bp rCRS Chronometer Ring &
 * Tissue Biochemical Threshold Sigmoidal Reserve Curve Renderer
 *
 * © 2026 Sefa Yılmaz (@sefayilmaz-bio)
 */

import {
  RCRS_LENGTH,
  RCRS_FEATURES,
  PATHOGENIC_HOTSPOTS,
  computeOxphosCapacity,
  getEffectiveThreshold,
} from './engine.js';

const TWO_PI = Math.PI * 2;
const START_ANGLE = -Math.PI / 2; // 12 o'clock = position 1 / 16,569 bp

function bpToAngle(bp) {
  const norm = (((bp - 1) % RCRS_LENGTH) + RCRS_LENGTH) % RCRS_LENGTH;
  return START_ANGLE + (norm / RCRS_LENGTH) * TWO_PI;
}

function normalizeAngleDiff(angle) {
  let a = angle - START_ANGLE;
  while (a < 0) a += TWO_PI;
  while (a >= TWO_PI) a -= TWO_PI;
  return a;
}

function isAngleInRange(testRel, startRel, endRel) {
  if (startRel <= endRel) {
    return testRel >= startRel && testRel <= endRel;
  }
  // Wraps around 0 (e.g. D-loop)
  return testRel >= startRel || testRel <= endRel;
}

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

/* =========================================================================
 * 1. INTERACTIVE 16,569 bp rCRS CIRCULAR CHRONOMETER MAP
 * ========================================================================= */

export class RingMapCanvas {
  constructor(canvas, tooltipEl, { getTranslator, onSelectFeature, onSelectHotspot }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.tooltipEl = tooltipEl;
    this.t = getTranslator;
    this.onSelectFeature = onSelectFeature;
    this.onSelectHotspot = onSelectHotspot;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;

    this.state = {
      selectedHotspotId: 'm.3243A>G',
      selectedFeatureId: 'MT-TL1',
      heteroplasmyPct: 68,
      effectiveThreshold: 78,
      hoveredItem: null, // { kind: 'hotspot' | 'feature', data }
    };

    this.hitHotspots = [];
    this.geometry = null;
    this.pulsePhase = 0;
    this.rafId = null;
    this.resizeRafId = null;
    this.isActive = true;

    this._bindEvents();
    this._initResizeObserver();
    this.resize();
    this._startPulse();
  }

  setState(patch) {
    Object.assign(this.state, patch);
    this.render();
  }

  setActive(active) {
    this.isActive = active;
    if (active) {
      this.resize();
      this._startPulse();
    } else if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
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

    const size = Math.min(rect.width, 560);
    const height = Math.max(320, Math.min(size, 520));
    this.width = rect.width;
    this.height = height;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    this.render();
  }

  _startPulse() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    let lastTime = performance.now();
    const tick = (now) => {
      if (!this.isActive) {
        this.rafId = null;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      this.pulsePhase = (this.pulsePhase + dt * 1.45) % 1;
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  _bindEvents() {
    this.canvas.addEventListener('mousemove', (e) => this._handlePointerMove(e));
    this.canvas.addEventListener('mouseleave', () => {
      this.state.hoveredItem = null;
      this.canvas.style.cursor = 'default';
      this._hideTooltip();
      this.render();
    });
    this.canvas.addEventListener('click', (e) => this._handleClick(e));
  }

  _getPointerPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }

  _hitTest(x, y) {
    if (!this.geometry) return null;

    // 1. Check pulsing pathogenic hotspot pins first (higher priority)
    for (const pin of this.hitHotspots) {
      const dx = x - pin.x;
      const dy = y - pin.y;
      if (dx * dx + dy * dy <= pin.hitRadius * pin.hitRadius) {
        return { kind: 'hotspot', data: pin.hotspot };
      }
    }

    // 2. Check circular tracks (outer + inner genes)
    const { cx, cy, outerR, innerR, trackWidth, staggerOffset } = this.geometry;
    const dx = x - cx;
    const dy = y - cy;
    const dist = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const relAngle = normalizeAngleDiff(angle);

    // Check inner track (- strand MT-ND6)
    if (Math.abs(dist - innerR) <= trackWidth * 0.72) {
      for (const feat of RCRS_FEATURES) {
        if (feat.track !== 'inner') continue;
        const sRel = normalizeAngleDiff(bpToAngle(feat.start));
        const eRel = normalizeAngleDiff(bpToAngle(feat.end));
        if (isAngleInRange(relAngle, sRel, eRel)) {
          return { kind: 'feature', data: feat };
        }
      }
    }

    // Check outer track (prioritize radialOffset === 1 small/overlapping genes first)
    const outerBandMin = outerR - trackWidth * 0.75;
    const outerBandMax = outerR + staggerOffset + trackWidth * 0.85;
    if (dist >= outerBandMin && dist <= outerBandMax) {
      const ordered = [
        ...RCRS_FEATURES.filter((f) => f.track === 'outer' && f.radialOffset === 1),
        ...RCRS_FEATURES.filter((f) => f.track === 'outer' && f.radialOffset === 0),
      ];
      for (const feat of ordered) {
        const segs = feat.segments || [{ start: feat.start, end: feat.end }];
        const targetR = outerR + (feat.radialOffset === 1 ? staggerOffset : 0);
        // Slightly forgiving angular margin for tiny tRNAs (70-76 bp)
        const minPad = feat.length < 150 ? 0.032 : 0.004;
        if (Math.abs(dist - targetR) <= trackWidth * 0.85 || feat.length < 150) {
          for (const seg of segs) {
            const sRel = Math.max(0, normalizeAngleDiff(bpToAngle(seg.start)) - minPad);
            const eRel = Math.min(TWO_PI, normalizeAngleDiff(bpToAngle(seg.end)) + minPad);
            if (isAngleInRange(relAngle, sRel, eRel)) {
              return { kind: 'feature', data: feat };
            }
          }
        }
      }
    }

    return null;
  }

  _handlePointerMove(e) {
    const pos = this._getPointerPos(e);
    const hit = this._hitTest(pos.x, pos.y);
    this.state.hoveredItem = hit;
    this.canvas.style.cursor = hit ? 'pointer' : 'default';

    if (hit) {
      this._showTooltip(hit, pos.x, pos.y);
    } else {
      this._hideTooltip();
    }
    this.render();
  }

  _handleClick(e) {
    const pos = this._getPointerPos(e);
    const hit = this._hitTest(pos.x, pos.y);
    if (!hit) return;

    if (hit.kind === 'hotspot' && this.onSelectHotspot) {
      this.onSelectHotspot(hit.data.id);
    } else if (hit.kind === 'feature' && this.onSelectFeature) {
      this.onSelectFeature(hit.data.id);
    }
  }

  _showTooltip(hit, x, y) {
    if (!this.tooltipEl) return;
    const t = this.t();

    let html = '';
    if (hit.kind === 'hotspot') {
      const h = hit.data;
      const loc = t(`hotspots.${h.id}`);
      html = `
        <div class="tt-title">${h.id} <span class="tt-badge tt-badge-crimson">${h.syndromeTag}</span></div>
        <div class="tt-row"><span>${t('selectedLocus')}:</span><strong>${h.geneId} (bp ${h.position.toLocaleString()})</strong></div>
        <div class="tt-row"><span>${t('typicalThreshold')}:</span><strong>${loc.thresholdText}</strong></div>
      `;
    } else {
      const f = hit.data;
      const coordStr =
        f.id === 'D-loop'
          ? '16,024–16,569 & 1–576 bp'
          : `${f.start.toLocaleString()}–${f.end.toLocaleString()} bp`;
      const strandStr =
        f.strand === '-'
          ? t('strandMinus')
          : f.strand === 'non-coding'
          ? t('strandNonCoding')
          : t('strandPlus');
      html = `
        <div class="tt-title">${f.name} <span class="tt-badge">${t(`geneClasses.${f.geneClass}`)}</span></div>
        <div class="tt-row"><span>${t('coordinates')}:</span><strong>${coordStr}</strong></div>
        <div class="tt-row"><span>${t('lengthBp')}:</span><strong>${f.length.toLocaleString()} bp</strong></div>
        <div class="tt-row"><span>${t('strand')}:</span><strong>${strandStr}</strong></div>
      `;
    }

    this.tooltipEl.innerHTML = html;
    this.tooltipEl.classList.add('visible');

    const pad = 14;
    const ttW = this.tooltipEl.offsetWidth || 220;
    const ttH = this.tooltipEl.offsetHeight || 90;
    let left = x + pad;
    let top = y - ttH - 10;
    if (left + ttW > this.width - 8) left = Math.max(8, x - ttW - pad);
    if (top < 8) top = Math.min(this.height - ttH - 8, y + pad);

    this.tooltipEl.style.left = `${left}px`;
    this.tooltipEl.style.top = `${top}px`;
  }

  _hideTooltip() {
    if (this.tooltipEl) this.tooltipEl.classList.remove('visible');
  }

  render() {
    if (!this.width || !this.height) return;
    const ctx = this.ctx;
    const t = this.t();

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.width, this.height);

    const cx = this.width / 2;
    const cy = this.height / 2;
    const minDim = Math.min(this.width, this.height);
    const outerR = minDim * 0.345;
    const trackWidth = Math.max(11, Math.min(18, minDim * 0.034));
    const staggerOffset = trackWidth * 0.68;
    const innerR = outerR - trackWidth * 1.65;
    const dialR = innerR - trackWidth * 1.15;

    this.geometry = { cx, cy, outerR, innerR, dialR, trackWidth, staggerOffset };
    this.hitHotspots = [];

    // 1. Subtle observatory astronomical compass rings & crosshair hairlines
    ctx.save();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (dialR * 0.92), cy + Math.sin(a) * (dialR * 0.92));
      ctx.lineTo(cx + Math.cos(a) * (outerR + staggerOffset + trackWidth * 1.1), cy + Math.sin(a) * (outerR + staggerOffset + trackWidth * 1.1));
      ctx.stroke();
    }

    // Outer reference backbone circle (+ strand)
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, TWO_PI);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = trackWidth * 0.36;
    ctx.stroke();

    // Inner reference backbone circle (- strand)
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, TWO_PI);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Chronometer kb graduation ticks along inner dial rim
    ctx.save();
    const tickOuter = innerR - trackWidth * 0.65;
    const tickInnerMinor = tickOuter - 4;
    const tickInnerMajor = tickOuter - 8;
    ctx.font = `500 ${minDim < 360 ? 8.5 : 9.5}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let bp = 0; bp < RCRS_LENGTH; bp += 500) {
      const a = bpToAngle(bp === 0 ? 1 : bp);
      const isMajor = bp % 2000 === 0;
      const r0 = isMajor ? tickInnerMajor : tickInnerMinor;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx.lineTo(cx + Math.cos(a) * tickOuter, cy + Math.sin(a) * tickOuter);
      ctx.strokeStyle = isMajor ? '#64748B' : '#CBD5E1';
      ctx.lineWidth = isMajor ? 1.4 : 0.9;
      ctx.stroke();

      if (isMajor && dialR > 66) {
        const lbl = bp === 0 ? '0' : `${bp / 1000}k`;
        const lr = tickInnerMajor - 11;
        ctx.fillStyle = '#64748B';
        ctx.fillText(lbl, cx + Math.cos(a) * lr, cy + Math.sin(a) * lr);
      }
    }
    ctx.restore();

    // 3. Render gene arcs (base layer first, radialOffset === 1 overlapping layer second)
    const drawOrder = [
      ...RCRS_FEATURES.filter((f) => f.radialOffset === 0),
      ...RCRS_FEATURES.filter((f) => f.radialOffset === 1),
    ];

    const labelCandidates = [];

    for (const feat of drawOrder) {
      const isSelected = this.state.selectedFeatureId === feat.id;
      const isHovered =
        this.state.hoveredItem &&
        this.state.hoveredItem.kind === 'feature' &&
        this.state.hoveredItem.data.id === feat.id;

      const r =
        feat.track === 'inner'
          ? innerR
          : outerR + (feat.radialOffset === 1 ? staggerOffset : 0);

      const segs = feat.segments || [{ start: feat.start, end: feat.end }];
      const arcW =
        feat.radialOffset === 1 ? trackWidth * 0.72 : trackWidth * (isSelected || isHovered ? 1.16 : 0.94);

      for (const seg of segs) {
        let a1 = bpToAngle(seg.start);
        let a2 = bpToAngle(seg.end);
        // Ensure minimum visible arc angle for tiny tRNA genes (~70 bp)
        const minArc = 0.036;
        if (a2 - a1 < minArc && seg.end > seg.start) {
          const mid = (a1 + a2) / 2;
          a1 = mid - minArc / 2;
          a2 = mid + minArc / 2;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, a1, a2);
        ctx.strokeStyle = feat.color;
        ctx.lineWidth = arcW;
        ctx.lineCap = 'butt';
        ctx.globalAlpha = isSelected || isHovered ? 1 : 0.88;
        ctx.stroke();

        if (isSelected || isHovered) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, a1, a2);
          ctx.strokeStyle = '#0F172A';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Compute midpoint angle for outer gene labels
      if (feat.length >= 280 || feat.id === 'D-loop') {
        const midAngle =
          feat.id === 'D-loop'
            ? START_ANGLE
            : (bpToAngle(feat.start) + bpToAngle(feat.end)) / 2;
        labelCandidates.push({
          feat,
          angle: midAngle,
          r: feat.track === 'inner' ? innerR : outerR + staggerOffset,
          isSelected,
          isHovered,
        });
      }
    }

    // 4. Collision-checked radial gene labels outside ring
    ctx.save();
    const labelFontSize = minDim < 380 ? 9.5 : 10.5;
    ctx.font = `600 ${labelFontSize}px "Space Grotesk", sans-serif`;
    const placedBoxes = [];
    const labelRadius = outerR + staggerOffset + trackWidth * 1.35;

    for (const item of labelCandidates) {
      const { feat, angle, isSelected, isHovered } = item;
      const text = feat.name.replace(/^MT-/, '');
      const textW = ctx.measureText(text).width;
      const textH = labelFontSize + 3;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const isRight = cos >= 0;
      const isTopBottom = Math.abs(cos) < 0.22;

      const lx = cx + cos * labelRadius;
      const ly = cy + sin * labelRadius;

      let tx = lx;
      if (!isTopBottom) {
        tx = isRight ? lx + textW / 2 + 2 : lx - textW / 2 - 2;
      }
      const box = {
        x1: tx - textW / 2 - 3,
        y1: ly - textH / 2 - 2,
        x2: tx + textW / 2 + 3,
        y2: ly + textH / 2 + 2,
      };

      // Check collision with previously placed labels & canvas bounds
      const outOfBounds =
        box.x1 < 4 || box.x2 > this.width - 4 || box.y1 < 4 || box.y2 > this.height - 4;
      const overlaps = placedBoxes.some(
        (b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2)
      );

      if (outOfBounds || (overlaps && !isSelected)) continue;
      placedBoxes.push(box);

      // Subtle leader tick from outer edge to label
      const tickStartR =
        feat.track === 'inner' ? innerR + trackWidth * 0.45 : outerR + trackWidth * 0.55;
      const tickEndR = labelRadius - 5;
      ctx.beginPath();
      ctx.moveTo(cx + cos * tickStartR, cy + sin * tickStartR);
      ctx.lineTo(cx + cos * tickEndR, cy + sin * tickEndR);
      ctx.strokeStyle = isSelected || isHovered ? '#0F172A' : '#CBD5E1';
      ctx.lineWidth = isSelected || isHovered ? 1.4 : 0.9;
      ctx.stroke();

      ctx.fillStyle = isSelected || isHovered ? '#0F172A' : '#334155';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, tx, ly);
    }
    ctx.restore();

    // 5. Pulsing Pathogenic Hotspot Pins (clickable!)
    for (const hs of PATHOGENIC_HOTSPOTS) {
      const a = bpToAngle(hs.position);
      const pinR = outerR + staggerOffset * 0.35;
      const px = cx + Math.cos(a) * pinR;
      const py = cy + Math.sin(a) * pinR;

      const isSelected = this.state.selectedHotspotId === hs.id;
      const isHovered =
        this.state.hoveredItem &&
        this.state.hoveredItem.kind === 'hotspot' &&
        this.state.hoveredItem.data.id === hs.id;

      const isAbove =
        isSelected && this.state.heteroplasmyPct >= this.state.effectiveThreshold;
      const pinColor = isSelected
        ? isAbove
          ? '#DC2626'
          : '#D97706'
        : '#DC2626';

      // Animated pulse halo
      const phaseOffset = (this.pulsePhase + (hs.position % 1000) / 1000) % 1;
      const haloR = (isSelected ? 7 : 5) + phaseOffset * (isSelected ? 14 : 9);
      const haloAlpha = (1 - phaseOffset) * (isSelected ? 0.55 : 0.32);

      ctx.save();
      ctx.beginPath();
      ctx.arc(px, py, haloR, 0, TWO_PI);
      ctx.fillStyle = pinColor;
      ctx.globalAlpha = haloAlpha;
      ctx.fill();

      // Core pin dot with white crisp collar
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.arc(px, py, isSelected || isHovered ? 6.5 : 5, 0, TWO_PI);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.lineWidth = isSelected || isHovered ? 2.8 : 2;
      ctx.strokeStyle = pinColor;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, isSelected || isHovered ? 3.2 : 2.5, 0, TWO_PI);
      ctx.fillStyle = pinColor;
      ctx.fill();

      // Crisp callout pill for the active hotspot
      if (isSelected) {
        const badgeText = `${hs.shortLabel}`;
        ctx.font = '600 10px "JetBrains Mono", monospace';
        const bw = ctx.measureText(badgeText).width + 12;
        const bh = 18;
        const pillDist = pinR + 26;
        let bx = cx + Math.cos(a) * pillDist - bw / 2;
        let by = cy + Math.sin(a) * pillDist - bh / 2;
        bx = Math.max(6, Math.min(this.width - bw - 6, bx));
        by = Math.max(6, Math.min(this.height - bh - 6, by));

        drawRoundedRect(ctx, bx, by, bw, bh, 5);
        ctx.fillStyle = '#0F172A';
        ctx.fill();
        ctx.strokeStyle = pinColor;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, bx + bw / 2, by + bh / 2 + 0.5);
      }
      ctx.restore();

      this.hitHotspots.push({
        hotspot: hs,
        x: px,
        y: py,
        hitRadius: 15,
      });
    }

    // 6. Central Observatory Chronometer Dial Readout
    ctx.save();
    const centerDiskR = Math.max(44, dialR - 18);
    ctx.beginPath();
    ctx.arc(cx, cy, centerDiskR, 0, TWO_PI);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    // Subtle inner hairline ring
    ctx.beginPath();
    ctx.arc(cx, cy, centerDiskR - 4.5, 0, TWO_PI);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const activeHotspot = PATHOGENIC_HOTSPOTS.find(
      (h) => h.id === this.state.selectedHotspotId
    );
    const activeFeature = RCRS_FEATURES.find(
      (f) => f.id === this.state.selectedFeatureId
    );

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (activeHotspot) {
      const above = this.state.heteroplasmyPct >= this.state.effectiveThreshold;
      ctx.fillStyle = above ? '#FCA5A5' : '#FCD34D';
      ctx.font = `600 ${centerDiskR < 58 ? 9 : 10}px "JetBrains Mono", monospace`;
      ctx.fillText(activeHotspot.syndromeTag, cx, cy - centerDiskR * 0.42);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${centerDiskR < 58 ? 11.5 : 13.5}px "JetBrains Mono", monospace`;
      ctx.fillText(activeHotspot.shortLabel, cx, cy - centerDiskR * 0.12);

      ctx.fillStyle = '#94A3B8';
      ctx.font = `500 ${centerDiskR < 58 ? 9 : 10}px "Space Grotesk", sans-serif`;
      ctx.fillText(activeHotspot.geneId, cx, cy + centerDiskR * 0.16);

      ctx.fillStyle = above ? '#F87171' : '#34D399';
      ctx.font = `600 ${centerDiskR < 58 ? 10 : 11}px "JetBrains Mono", monospace`;
      ctx.fillText(`h = ${this.state.heteroplasmyPct}%`, cx, cy + centerDiskR * 0.46);
    } else if (activeFeature) {
      ctx.fillStyle = '#93C5FD';
      ctx.font = `600 ${centerDiskR < 58 ? 9 : 10}px "JetBrains Mono", monospace`;
      ctx.fillText(activeFeature.geneClass, cx, cy - centerDiskR * 0.42);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `700 ${centerDiskR < 58 ? 12 : 14}px "Space Grotesk", sans-serif`;
      ctx.fillText(activeFeature.name, cx, cy - centerDiskR * 0.1);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = `500 ${centerDiskR < 58 ? 9 : 10}px "JetBrains Mono", monospace`;
      const rangeStr =
        activeFeature.id === 'D-loop'
          ? '16024–576'
          : `${activeFeature.start}–${activeFeature.end}`;
      ctx.fillText(rangeStr, cx, cy + centerDiskR * 0.18);

      ctx.fillStyle = '#94A3B8';
      ctx.font = `500 ${centerDiskR < 58 ? 9 : 10}px "JetBrains Mono", monospace`;
      ctx.fillText(`${activeFeature.length.toLocaleString()} bp`, cx, cy + centerDiskR * 0.45);
    } else {
      ctx.fillStyle = '#93C5FD';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(t('ringCenterDefaultSub'), cx, cy - 22);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 14px "Space Grotesk", sans-serif';
      ctx.fillText(t('ringCenterDefaultTitle'), cx, cy);

      ctx.fillStyle = '#FCD34D';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(t('ringCenterSize'), cx, cy + 22);
    }
    ctx.restore();

    ctx.restore();
  }
}

/* =========================================================================
 * 2. TISSUE BIOCHEMICAL THRESHOLD SIGMOIDAL RESERVE CURVE CANVAS
 * ========================================================================= */

export class ThresholdCurveCanvas {
  constructor(canvas, { getTranslator, onScrubHeteroplasmy }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.t = getTranslator;
    this.onScrubHeteroplasmy = onScrubHeteroplasmy;

    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.plotRect = null;
    this.hoverH = null;
    this.isDragging = false;
    this.resizeRafId = null;

    this.state = {
      hotspot: PATHOGENIC_HOTSPOTS[0],
      tissueProfileId: 'standard',
      heteroplasmyPct: 68,
    };

    this._bindEvents();
    this._initResizeObserver();
    this.resize();
  }

  setState(patch) {
    Object.assign(this.state, patch);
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
    this.height = 248;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    this.render();
  }

  _xToHeteroplasmy(x) {
    if (!this.plotRect) return null;
    const { left, width } = this.plotRect;
    const frac = Math.max(0, Math.min(1, (x - left) / width));
    return Math.round(frac * 100);
  }

  _bindEvents() {
    const getPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    this.canvas.addEventListener('pointerdown', (e) => {
      const pos = getPos(e);
      if (!this.plotRect) return;
      if (pos.x >= this.plotRect.left - 8 && pos.x <= this.plotRect.left + this.plotRect.width + 8) {
        this.isDragging = true;
        this.canvas.setPointerCapture?.(e.pointerId);
        const h = this._xToHeteroplasmy(pos.x);
        if (h !== null && this.onScrubHeteroplasmy) this.onScrubHeteroplasmy(h);
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const pos = getPos(e);
      if (!this.plotRect) return;
      const inPlot =
        pos.x >= this.plotRect.left &&
        pos.x <= this.plotRect.left + this.plotRect.width &&
        pos.y >= this.plotRect.top &&
        pos.y <= this.plotRect.top + this.plotRect.height;

      this.canvas.style.cursor = inPlot || this.isDragging ? 'ew-resize' : 'default';

      if (this.isDragging) {
        const h = this._xToHeteroplasmy(pos.x);
        if (h !== null && this.onScrubHeteroplasmy) this.onScrubHeteroplasmy(h);
        this.hoverH = h;
      } else {
        this.hoverH = inPlot ? this._xToHeteroplasmy(pos.x) : null;
      }
      this.render();
    });

    const endDrag = () => {
      this.isDragging = false;
    };
    this.canvas.addEventListener('pointerup', endDrag);
    this.canvas.addEventListener('pointercancel', endDrag);
    this.canvas.addEventListener('mouseleave', () => {
      this.isDragging = false;
      this.hoverH = null;
      this.render();
    });
  }

  render() {
    if (!this.width || !this.height) return;
    const ctx = this.ctx;
    const t = this.t();

    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.width, this.height);

    const pad = { top: 26, right: 20, bottom: 42, left: 48 };
    const plotW = Math.max(60, this.width - pad.left - pad.right);
    const plotH = Math.max(60, this.height - pad.top - pad.bottom);
    this.plotRect = { left: pad.left, top: pad.top, width: plotW, height: plotH };

    const xOf = (h) => pad.left + (h / 100) * plotW;
    const yOf = (cap) => pad.top + (1 - cap / 100) * plotH;

    const { hotspot, tissueProfileId, heteroplasmyPct } = this.state;
    const { effectiveT, steepness, residualMin } = getEffectiveThreshold(
      hotspot,
      tissueProfileId
    );

    // 1. Background metabolic reserve vs bioenergetic failure zone shading
    const tx = xOf(effectiveT);
    ctx.fillStyle = 'rgba(5, 150, 105, 0.06)';
    ctx.fillRect(pad.left, pad.top, tx - pad.left, plotH);

    ctx.fillStyle = 'rgba(220, 38, 38, 0.08)';
    ctx.fillRect(tx, pad.top, pad.left + plotW - tx, plotH);

    // Subtle zone labels inside top corners (width-checked to prevent overlap)
    ctx.font = '600 9.5px "Space Grotesk", sans-serif';
    const resLabel = t('curveReserveZone');
    const failLabel = t('curveFailureZone');
    if (tx - pad.left > ctx.measureText(resLabel).width + 14) {
      ctx.fillStyle = 'rgba(5, 150, 105, 0.85)';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(resLabel, pad.left + 8, pad.top + 6);
    }
    if (pad.left + plotW - tx > ctx.measureText(failLabel).width + 12) {
      ctx.fillStyle = 'rgba(220, 38, 38, 0.85)';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';
      ctx.fillText(failLabel, pad.left + plotW - 6, pad.top + 6);
    }

    // 2. Grid lines & axis ticks
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';

    for (let y = 0; y <= 100; y += 25) {
      const py = yOf(y);
      ctx.beginPath();
      ctx.moveTo(pad.left, py);
      ctx.lineTo(pad.left + plotW, py);
      ctx.stroke();

      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${y}%`, pad.left - 7, py);
    }

    for (let x = 0; x <= 100; x += 20) {
      const px = xOf(x);
      ctx.beginPath();
      ctx.moveTo(px, pad.top);
      ctx.lineTo(px, pad.top + plotH);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`${x}%`, px, pad.top + plotH + 6);
    }

    // Axes frame
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, pad.top + plotH);
    ctx.lineTo(pad.left + plotW, pad.top + plotH);
    ctx.stroke();

    // Axis titles
    ctx.fillStyle = '#334155';
    ctx.font = '600 10.5px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(t('axisHeteroplasmy'), pad.left + plotW / 2, this.height - 3);

    ctx.save();
    ctx.translate(12, pad.top + plotH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(t('axisOxphos'), 0, 0);
    ctx.restore();

    // 3. Threshold vertical marker(s)
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(tx, pad.top);
    ctx.lineTo(tx, pad.top + plotH);
    ctx.stroke();

    // Primary threshold pill above plot
    const tLabel = `${t('curveThresholdLabel')} ≈ ${effectiveT}%`;
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    const tw = ctx.measureText(tLabel).width + 10;
    const pillX = Math.max(pad.left, Math.min(pad.left + plotW - tw, tx - tw / 2));
    drawRoundedRect(ctx, pillX, 4, tw, 17, 4);
    ctx.fillStyle = '#FEF3C7';
    ctx.fill();
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 1;
    ctx.setLineDash([]);
    ctx.stroke();
    ctx.fillStyle = '#92400E';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tLabel, pillX + tw / 2, 12.5);

    // Optional secondary Leigh threshold (>90%) for m.8993T>G
    if (hotspot && hotspot.secondaryThreshold) {
      const lx = xOf(hotspot.secondaryThreshold);
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(lx, pad.top);
      ctx.lineTo(lx, pad.top + plotH);
      ctx.stroke();
      ctx.setLineDash([]);
      if (lx - (pillX + tw) > 4) {
        ctx.fillStyle = '#DC2626';
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(t('curveLeighLabel'), pad.left + plotW, 12.5);
      }
    }
    ctx.restore();

    // 4. Sigmoidal OXPHOS Reserve Curve
    const grad = ctx.createLinearGradient(pad.left, 0, pad.left + plotW, 0);
    const tFrac = Math.max(0.05, Math.min(0.95, effectiveT / 100));
    grad.addColorStop(0, '#059669');
    grad.addColorStop(Math.max(0.05, tFrac - 0.1), '#1D4ED8');
    grad.addColorStop(tFrac, '#D97706');
    grad.addColorStop(Math.min(1, tFrac + 0.12), '#DC2626');
    grad.addColorStop(1, '#991B1B');

    ctx.save();
    ctx.beginPath();
    for (let h = 0; h <= 100; h += 0.5) {
      const cap = computeOxphosCapacity(h, effectiveT, steepness, residualMin);
      const px = xOf(h);
      const py = yOf(cap);
      if (h === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    // 5. Optional hover preview hairline
    if (this.hoverH !== null && this.hoverH !== heteroplasmyPct) {
      const hCap = computeOxphosCapacity(this.hoverH, effectiveT, steepness, residualMin);
      const hx = xOf(this.hoverH);
      const hy = yOf(hCap);
      ctx.save();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.setLineDash([2, 2]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top + plotH);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, TWO_PI);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // 6. Active Heteroplasmy Marker Point + Orthogonal Crosshair
    const activeCap = computeOxphosCapacity(
      heteroplasmyPct,
      effectiveT,
      steepness,
      residualMin
    );
    const ax = xOf(heteroplasmyPct);
    const ay = yOf(activeCap);
    const pointColor =
      heteroplasmyPct >= effectiveT
        ? '#DC2626'
        : heteroplasmyPct >= effectiveT - 12
        ? '#D97706'
        : '#059669';

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = pointColor;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(ax, pad.top + plotH);
    ctx.lineTo(ax, ay);
    ctx.lineTo(pad.left, ay);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(ax, ay, 7.5, 0, TWO_PI);
    ctx.fillStyle = pointColor;
    ctx.globalAlpha = 0.22;
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.arc(ax, ay, 4.8, 0, TWO_PI);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = pointColor;
    ctx.stroke();

    // Floating value tag near marker (avoiding edge clip)
    const tagText = `h=${heteroplasmyPct}% → ${activeCap.toFixed(0)}%`;
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    const tagW = ctx.measureText(tagText).width + 10;
    const tagH = 18;
    let tagX = ax + 10;
    let tagY = ay - tagH - 6;
    if (tagX + tagW > pad.left + plotW - 2) tagX = ax - tagW - 10;
    if (tagY < pad.top + 2) tagY = ay + 10;

    drawRoundedRect(ctx, tagX, tagY, tagW, tagH, 4);
    ctx.fillStyle = '#0F172A';
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, tagX + tagW / 2, tagY + tagH / 2 + 0.5);
    ctx.restore();

    ctx.restore();
  }
}
