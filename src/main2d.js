import {
  PLOT, HOUSE, PORCH, TERRACE_OPENING,
  DEFAULT_ARCHITECTURE, getPlotHalfWidthAtY, loadLayoutState, saveLayoutState, resetLayoutState,
  computeAreaStats, fmtFeetInches, getActivePlanId, setActivePlanId, getPlanSpec,
} from './planData.js';
import { initPWA } from './pwa.js';

initPWA('btn-install-2d');

let currentPlanId = getActivePlanId();
setActivePlanId(currentPlanId);
let activePlan = getPlanSpec(currentPlanId);
let layoutState = loadLayoutState(currentPlanId);

function archDelta(id) {
  const def = DEFAULT_ARCHITECTURE[id];
  const pos = layoutState.architecture?.[id] || def;
  return { x: pos.hx - def.hx, y: pos.hy - def.hy };
}

function movedWall(wall) {
  if (!wall.id.startsWith('cbath_')) return wall;
  const d = archDelta('commonBath');
  return { ...wall, x0: wall.x0 + d.x, x1: wall.x1 + d.x, y0: wall.y0 + d.y, y1: wall.y1 + d.y };
}

function baseOpening(opening) {
  if (opening.id === 'W16') {
    const d = archDelta('commonBath');
    return { ...opening, y0: opening.y0 + d.y, y1: opening.y1 + d.y };
  }
  if (opening.id !== 'D7') return { ...opening };
  const d = archDelta('commonBath');
  if (opening.orientation === 'H') return { ...opening, x0: opening.x0 + d.x, x1: opening.x1 + d.x, y: opening.y + d.y };
  return { ...opening, x: opening.x + d.x, y0: opening.y0 + d.y, y1: opening.y1 + d.y };
}

function currentOpening(opening) {
  const moved = baseOpening(opening);
  const offset = layoutState.openings?.[opening.id]?.offsetM || 0;
  if (moved.orientation === 'H') {
    moved.x0 += offset;
    moved.x1 += offset;
  } else {
    moved.y0 += offset;
    moved.y1 += offset;
  }
  return moved;
}

function movedDoor(door) { return currentOpening(door); }
function movedWindow(window) { return currentOpening(window); }

function setOpeningOffset(id, desiredOffset) {
  const opening = [...activePlan.doors, ...activePlan.windows].find((item) => item.id === id);
  if (!opening) return;
  const base = baseOpening(opening);
  const wall = movedWall(activePlan.walls.find((item) => item.id === opening.wallId));
  const horizontal = opening.orientation === 'H';
  const startKey = horizontal ? 'x0' : 'y0';
  const endKey = horizontal ? 'x1' : 'y1';
  const wallStart = horizontal ? wall.x0 : wall.y0;
  const wallEnd = horizontal ? wall.x1 : wall.y1;
  const width = base[endKey] - base[startKey];
  const siblings = [...activePlan.doors, ...activePlan.windows].filter((item) => item.wallId === opening.wallId && item.id !== id)
    .map(currentOpening).sort((a, b) => a[startKey] - b[startKey]);
  const gap = 0.10;
  const zones = [];
  let cursor = wallStart + 0.05;
  siblings.forEach((other) => {
    const freeEnd = other[startKey] - width - gap;
    if (freeEnd >= cursor) zones.push([cursor, freeEnd]);
    cursor = Math.max(cursor, other[endKey] + gap);
  });
  const lastStart = cursor;
  const lastEnd = wallEnd - width - 0.05;
  if (lastEnd >= lastStart) zones.push([lastStart, lastEnd]);
  if (!zones.length) return;
  const target = base[startKey] + desiredOffset;
  const best = zones.map(([lo, hi]) => Math.max(lo, Math.min(hi, target)))
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
  layoutState.openings ||= {};
  layoutState.openings[id] = { offsetM: +(best - base[startKey]).toFixed(2) };
}

function openingHitBounds(opening) {
  return opening.orientation === 'H'
    ? rectFromHouse(opening.x0, opening.x1, opening.y - 0.16, opening.y + 0.16)
    : rectFromHouse(opening.x - 0.16, opening.x + 0.16, opening.y0, opening.y1);
}

const UNIT_MODE_STORAGE_KEY = 'homeplan_unit_mode';
function getInitialUnitMode() {
  const saved = localStorage.getItem(UNIT_MODE_STORAGE_KEY);
  return ['both', 'ft', 'm'].includes(saved) ? saved : 'both';
}

const state = {
  mirrorX: localStorage.getItem('homeplan_mirrorX') === '1',
  unitMode: getInitialUnitMode(), // 'both' | 'ft' | 'm'
  editMode: false,
  selectedFurnitureId: null,
};

function fmtLen(m) {
  if (state.unitMode === 'm') return `${m.toFixed(2)} m`;
  if (state.unitMode === 'ft') return fmtFeetInches(m);
  return `${m.toFixed(2)} m (${fmtFeetInches(m)})`;
}

function fmtLenShort(m) {
  if (state.unitMode === 'm') return `${m.toFixed(2)}m`;
  if (state.unitMode === 'ft') return fmtFeetInches(m);
  return `${m.toFixed(2)}m / ${fmtFeetInches(m)}`;
}

function fmtArea(sqM, sqFt) {
  if (state.unitMode === 'm') return `${sqM} m²`;
  if (state.unitMode === 'ft') return `${sqFt} sq.ft`;
  return `${sqFt} sq.ft (${sqM} m²)`;
}

const NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

function textEl(txt, attrs = {}, parent = null) {
  const node = el('text', attrs, parent);
  node.textContent = txt;
  return node;
}

// Convert house-local (hx, hy) -> SVG coords (px) with North UP, South DOWN
// Scale: 1 m = 52 px
const S = 52;
function tx(hx) {
  return (state.mirrorX ? -hx : hx) * S;
}
function ty(hy) {
  return -hy * S; // hy increases North -> SVG Y goes UP (negative)
}
function rectFromHouse(hx0, hx1, hy0, hy1) {
  const xA = tx(hx0), xB = tx(hx1);
  const yA = ty(hy0), yB = ty(hy1);
  return {
    x: Math.min(xA, xB),
    y: Math.min(yA, yB),
    w: Math.abs(xB - xA),
    h: Math.abs(yB - yA),
  };
}

function drawDimLine(parent, x1, y1, x2, y2, label, textOffset = -8, vertical = false) {
  const g = el('g', { class: 'dim-line' }, parent);
  el('line', { x1, y1, x2, y2, stroke: '#1e293b', 'stroke-width': 1.1 }, g);
  // Ticks
  const t = 5;
  if (vertical) {
    el('line', { x1: x1 - t, y1, x2: x1 + t, y2: y1, stroke: '#1e293b', 'stroke-width': 1.2 }, g);
    el('line', { x1: x2 - t, y1: y2, x2: x2 + t, y2, stroke: '#1e293b', 'stroke-width': 1.2 }, g);
    const mx = (x1 + x2) / 2 + textOffset;
    const my = (y1 + y2) / 2;
    const txt = textEl(label, {
      x: mx,
      y: my,
      'font-size': 10.5,
      'font-weight': 700,
      fill: '#0f172a',
      'text-anchor': 'middle',
      transform: `rotate(-90 ${mx} ${my})`,
    }, g);
    return txt;
  } else {
    el('line', { x1, y1: y1 - t, x2: x1, y2: y1 + t, stroke: '#1e293b', 'stroke-width': 1.2 }, g);
    el('line', { x1: x2, y1: y2 - t, x2, y2: y2 + t, stroke: '#1e293b', 'stroke-width': 1.2 }, g);
    textEl(label, {
      x: (x1 + x2) / 2,
      y: (y1 + y2) / 2 + textOffset,
      'font-size': 10.5,
      'font-weight': 700,
      fill: '#0f172a',
      'text-anchor': 'middle',
    }, g);
  }
}

function renderFloorPlanSVG() {
  const host = document.getElementById('floorplan-host');
  host.innerHTML = '';

  const stats = computeAreaStats(currentPlanId);
  // ViewBox bounds in SVG px
  const vbX = -320, vbY = -890, vbW = 640, vbH = 1090;
  const svg = el('svg', {
    id: 'floorplan-svg',
    viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`,
    xmlns: NS,
  }, host);

  // Subtle architectural grid background
  const defs = el('defs', {}, svg);
  const pat = el('pattern', { id: 'grid2d', width: S, height: S, patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: `M ${S} 0 L 0 0 0 ${S}`, fill: 'none', stroke: '#eef2f6', 'stroke-width': 1 }, pat);
  el('rect', { x: vbX, y: vbY, width: vbW, height: vbH, fill: 'url(#grid2d)' }, svg);

  // Porch floor
  const pr = rectFromHouse(PORCH.x0, PORCH.x1, PORCH.y0, PORCH.y1);
  el('rect', { x: pr.x, y: pr.y, width: pr.w, height: pr.h, fill: '#f3ece2', stroke: '#475569', 'stroke-width': 1.5 }, svg);
  // Porch steps
  for (let s = 1; s <= 3; s++) {
    const sr = rectFromHouse(PORCH.x0 + 0.5, PORCH.x1 - 0.5, PORCH.y0 - s * 0.30, PORCH.y0 - (s - 1) * 0.30);
    el('rect', { x: sr.x, y: sr.y, width: sr.w, height: sr.h, fill: '#e2e8f0', stroke: '#64748b', 'stroke-width': 1 }, svg);
  }
  // Porch columns
  [
    [PORCH.x0 + 0.05, PORCH.x0 + 0.29, PORCH.y0 + 0.05, PORCH.y0 + 0.29],
    [PORCH.x1 - 0.29, PORCH.x1 - 0.05, PORCH.y0 + 0.05, PORCH.y0 + 0.29],
  ].forEach(([a, b, c, d]) => {
    const cr = rectFromHouse(a, b, c, d);
    el('rect', { x: cr.x, y: cr.y, width: cr.w, height: cr.h, fill: '#334155' }, svg);
  });

  // Room color fills
  stats.roomStats.forEach((sourceRoom) => {
    const d = sourceRoom.id === 'common_bath' ? archDelta('commonBath') : { x: 0, y: 0 };
    const r = { ...sourceRoom, x0: sourceRoom.x0 + d.x, x1: sourceRoom.x1 + d.x, y0: sourceRoom.y0 + d.y, y1: sourceRoom.y1 + d.y };
    const rr = rectFromHouse(r.x0, r.x1, r.y0, r.y1);
    el('rect', { x: rr.x, y: rr.y, width: rr.w, height: rr.h, fill: r.color, opacity: 0.65 }, svg);
  });

  // ==================== STRUCTURAL STAIRCASE (BETWEEN LIVING & DINING) + TERRACE OPENING ====================
  const stairG = el('g', { opacity: 0.82, stroke: '#475569', 'stroke-width': 1.1, fill: '#ffffff' }, svg);
  function sRect(hx0, hx1, hy0, hy1, fill = '#ffffff', rx = 0) {
    const r = rectFromHouse(hx0, hx1, hy0, hy1);
    return el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill, rx }, stairG);
  }
  // Compact stair starting behind WC (y = 6.05): 4 steps north -> turn right across split rectangular landing -> climb south over sunken WC.
  const stairD = archDelta('stair');
  const wcD = archDelta('commonBath');
  const wcCorner = rectFromHouse(2.35 + wcD.x, 3.45 + wcD.x, 4.80 + wcD.y, 6.05 + wcD.y);
  el('rect', { x: wcCorner.x, y: wcCorner.y, width: wcCorner.w, height: wcCorner.h, fill: '#cfe9f0', opacity: 0.85, stroke: '#0284c7', 'stroke-width': 1, 'stroke-dasharray': '4,3', 'data-arch-id': 'commonBath', style: state.editMode ? 'cursor:move' : '' }, svg);
  // Step-down threshold strip inside D7 onto -0.32 m sunken WC floor
  const wcStep = rectFromHouse(2.49 + wcD.x, 3.33 + wcD.x, 4.80 + wcD.y, 4.98 + wcD.y);
  el('rect', { x: wcStep.x, y: wcStep.y, width: wcStep.w, height: wcStep.h, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 0.8 }, svg);
  // Flight 1 (y = 6.05..7.05) leaving y = 4.80..6.05 beside WC completely open
  for (let i = 0; i < 4; i++) {
    const yy = 6.05 + i * 0.25 + stairD.y;
    sRect(1.25 + stairD.x, 2.25 + stairD.x, yy, yy + 0.25, '#f8fafc');
    el('line', { x1: tx(1.25 + stairD.x), y1: ty(yy), x2: tx(2.25 + stairD.x), y2: ty(yy), stroke: '#64748b', 'stroke-width': 0.8 }, stairG);
  }
  el('line', { x1: tx(1.25 + stairD.x), y1: ty(7.05 + stairD.y), x2: tx(2.25 + stairD.x), y2: ty(7.05 + stairD.y), stroke: '#64748b', 'stroke-width': 0.8 }, stairG);
  // Turn-right split rectangular landing (steps 5, 6, 7 across y = 7.05..8.05)
  sRect(1.25 + stairD.x, 2.25 + stairD.x, 7.05 + stairD.y, 8.05 + stairD.y, '#f1f5f9');
  sRect(2.25 + stairD.x, 3.45 + stairD.x, 7.55 + stairD.y, 8.05 + stairD.y, '#f8fafc');
  sRect(2.35 + stairD.x, 3.45 + stairD.x, 7.05 + stairD.y, 7.55 + stairD.y, '#f8fafc');
  // Flight 2 (y = 7.05 -> 4.80): solid steps 6.05..7.05, dashed overhead steps 4.80..6.05 above sunken WC
  for (let i = 0; i < 9; i++) {
    const yTop = 7.05 - i * 0.25 + stairD.y;
    const yBot = yTop - 0.25;
    if (yBot >= 6.04) {
      const f2r = rectFromHouse(2.35 + stairD.x, 3.45 + stairD.x, yBot, yTop);
      el('rect', { x: f2r.x, y: f2r.y, width: f2r.w, height: f2r.h, fill: '#f8fafc', opacity: 0.72 }, stairG);
    }
    const overhead = yBot < 6.04;
    el('line', {
      x1: tx(2.35 + stairD.x),
      y1: ty(yBot),
      x2: tx(3.45 + stairD.x),
      y2: ty(yBot),
      stroke: '#64748b',
      'stroke-width': 0.8,
      ...(overhead ? { 'stroke-dasharray': '3,2', opacity: 0.75 } : {}),
    }, stairG);
  }
  // Directional UP path: Start behind WC -> North -> Turn Right -> South over WC
  el('path', {
    d: `M ${tx(1.75 + stairD.x)} ${ty(6.12 + stairD.y)} L ${tx(1.75 + stairD.x)} ${ty(7.78 + stairD.y)} L ${tx(2.90 + stairD.x)} ${ty(7.78 + stairD.y)} L ${tx(2.90 + stairD.x)} ${ty(6.20 + stairD.y)}`,
    fill: 'none', stroke: '#0f172a', 'stroke-width': 1.3,
  }, stairG);
  el('path', {
    d: `M ${tx(2.90 + stairD.x) - 3.5} ${ty(6.20 + stairD.y) - 5} L ${tx(2.90 + stairD.x)} ${ty(6.20 + stairD.y)} L ${tx(2.90 + stairD.x) + 3.5} ${ty(6.20 + stairD.y) - 5}`,
    fill: 'none', stroke: '#0f172a', 'stroke-width': 1.3,
  }, stairG);
  textEl('UP', { x: tx(1.75 + stairD.x) + 5, y: ty(6.65 + stairD.y), 'font-size': 8, 'font-weight': 800, fill: '#0f172a' }, stairG);
  stairG.setAttribute('data-arch-id', 'stair');
  stairG.setAttribute('style', state.editMode ? 'cursor:move' : '');
  const walkRoute = rectFromHouse(0.30, 1.25, 4.80, 8.05);
  el('rect', { x: walkRoute.x, y: walkRoute.y, width: walkRoute.w, height: walkRoute.h, fill: '#bfdbfe', opacity: 0.22, stroke: '#2563eb', 'stroke-width': 1, 'stroke-dasharray': '5,3' }, svg);
  const walkCX = walkRoute.x + walkRoute.w / 2, walkCY = walkRoute.y + walkRoute.h / 2;
  textEl('0.95 m CLEAR WALKWAY', { x: walkCX, y: walkCY, transform: `rotate(-90 ${walkCX} ${walkCY})`, 'font-size': 8, 'font-weight': 800, fill: '#1d4ed8', 'text-anchor': 'middle' }, svg);
  // Dashed Terrace Stairwell Cutout outline
  const toR = rectFromHouse(TERRACE_OPENING.x0 + stairD.x, TERRACE_OPENING.x1 + stairD.x, TERRACE_OPENING.y0 + stairD.y, TERRACE_OPENING.y1 + stairD.y);
  el('rect', { x: toR.x, y: toR.y, width: toR.w, height: toR.h, fill: 'none', stroke: '#d97706', 'stroke-width': 1.5, 'stroke-dasharray': '5,3' }, stairG);

  const furnLayer = el('g', { id: 'furn-2d-layer' }, svg);
  const rotSign = state.mirrorX ? -1 : 1;

  function drawItem2D(item) {
    const isSel = state.editMode && state.selectedFurnitureId === item.id;
    const sX = rotSign * (item.flipX ? -1 : 1);
    const bathDelta = ['f_cbath_wc', 'f_cbath_tap'].includes(item.id) ? archDelta('commonBath') : { x: 0, y: 0 };
    const g = el('g', {
      'data-fid': item.id,
      transform: `translate(${tx(item.hx + bathDelta.x)}, ${ty(item.hy + bathDelta.y)}) rotate(${(item.rotDeg || 0) * rotSign})`,
      style: state.editMode ? 'cursor: move;' : '',
      class: isSel ? 'svg-item-selected' : '',
    }, furnLayer);

    const strokeCol = isSel ? '#d97706' : '#475569';
    const sw = isSel ? 1.8 : 1.1;

    function lBox(lx0, lx1, ly0, ly1, fill = '#ffffff', rx = 2) {
      const xA = lx0 * sX * S, xB = lx1 * sX * S;
      const yA = -ly0 * S, yB = -ly1 * S;
      return el('rect', {
        x: Math.min(xA, xB),
        y: Math.min(yA, yB),
        width: Math.abs(xB - xA),
        height: Math.abs(yB - yA),
        fill,
        stroke: strokeCol,
        'stroke-width': sw,
        rx,
      }, g);
    }

    switch (item.type) {
      case 'kitchen_u_ne': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, -hw + 0.60, -hd + 0.15, hd - 0.60, '#cbd5e1', 1);
        lBox(hw - 0.60, hw, -hd + 0.95, hd - 0.60, '#cbd5e1', 1);
        lBox(-hw + 0.90, hw, hd - 0.60, hd, '#cbd5e1', 1);
        lBox(-hw + 0.04, -hw + 0.56, -hd + 0.18, hd - 0.63, '#e2e8f0', 0);
        lBox(hw - 0.56, hw - 0.04, -hd + 0.98, hd - 0.63, '#e2e8f0', 0);
        lBox(-hw + 0.93, hw - 0.04, hd - 0.56, hd - 0.04, '#e2e8f0', 0);
        const hobX = -hw + 0.30, hobY = -0.175;
        lBox(hobX - 0.23, hobX + 0.23, hobY - 0.22, hobY + 0.22, '#334155', 2);
        [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dy) => {
          el('circle', { cx: dx * sX * S + hobX * sX * S, cy: -(hobY + dy) * S, r: 0.065 * S, fill: '#111827', stroke: '#94a3b8', 'stroke-width': 0.7 }, g);
        }));
        const sinkX = hw - 0.30, sinkY = 0.075;
        lBox(sinkX - 0.22, sinkX + 0.22, sinkY - 0.19, sinkY + 0.19, '#64748b', 5);
        lBox(sinkX - 0.17, sinkX + 0.17, sinkY - 0.14, sinkY + 0.14, '#cbd5e1', 5);
        el('circle', { cx: sinkX * sX * S, cy: -sinkY * S, r: 0.045 * S, fill: '#0f766e', stroke: strokeCol, 'stroke-width': 0.6 }, g);
        const chopX = -0.075, chopY = hd - 0.30;
        lBox(chopX - 0.47, chopX + 0.43, chopY - 0.22, chopY + 0.22, '#b88656', 3);
        [[-0.27, -0.08, '#16a34a'], [-0.09, 0.02, '#dc2626'], [0.12, 0.08, '#eab308']].forEach(([x, y, fill]) => {
          el('circle', { cx: x * sX * S, cy: -(chopY + y) * S, r: 0.045 * S, fill }, g);
        });
        break;
      }
      case 'kitchen_u': {
        const hw = item.w / 2, hd = item.d / 2;
        // West run (Sink under W7), South run (Hob), North run (Prep with NW D8 gap & NE fridge clearance)
        lBox(-hw, -hw + 0.60, -hd + 0.60, hd - 0.85, '#cbd5e1', 1);
        lBox(-hw, hw - 0.85, -hd, -hd + 0.60, '#cbd5e1', 1);
        lBox(-hw + 1.05, hw - 0.85, hd - 0.60, hd, '#cbd5e1', 1);
        lBox(-hw + 0.04, -hw + 0.56, -hd + 0.63, hd - 0.88, '#e2e8f0', 0);
        lBox(-hw + 0.04, hw - 0.88, -hd + 0.04, -hd + 0.56, '#e2e8f0', 0);
        lBox(-hw + 1.08, hw - 0.88, hd - 0.56, hd - 0.04, '#e2e8f0', 0);
        const hobX = -0.35, hobY = -hd + 0.30;
        lBox(hobX - 0.23, hobX + 0.23, hobY - 0.22, hobY + 0.22, '#334155', 2);
        [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dy) => {
          el('circle', { cx: (hobX + dx) * sX * S, cy: -(hobY + dy) * S, r: 0.065 * S, fill: '#111827', stroke: '#94a3b8', 'stroke-width': 0.7 }, g);
        }));
        const sinkX = -hw + 0.30, sinkY = 0.10;
        lBox(sinkX - 0.20, sinkX + 0.20, sinkY - 0.22, sinkY + 0.22, '#64748b', 5);
        lBox(sinkX - 0.15, sinkX + 0.15, sinkY - 0.17, sinkY + 0.17, '#cbd5e1', 5);
        el('circle', { cx: sinkX * sX * S, cy: -sinkY * S, r: 0.045 * S, fill: '#0f766e', stroke: strokeCol, 'stroke-width': 0.6 }, g);
        const chopX = 0.10, chopY = hd - 0.30;
        lBox(chopX - 0.45, chopX + 0.45, chopY - 0.20, chopY + 0.20, '#b88656', 3);
        [[-0.25, -0.05, '#16a34a'], [-0.05, 0.04, '#dc2626'], [0.18, 0.07, '#eab308']].forEach(([x, y, fill]) => {
          el('circle', { cx: (chopX + x) * sX * S, cy: -(chopY + y) * S, r: 0.045 * S, fill }, g);
        });
        break;
      }
      case 'kitchen_l':
        lBox(0.32, 0.94, -1.32, 1.31, '#e2e8f0', 0);
        lBox(-0.95, 0.32, 0.71, 1.31, '#e2e8f0', 0);
        lBox(-0.60, 0.10, 0.78, 1.23, '#cbd5e1', 2);
        [[-0.42, 0.91], [-0.08, 0.91], [-0.42, 1.11], [-0.08, 1.11]].forEach(([bx, by]) => {
          el('circle', { cx: bx * sX * S, cy: -by * S, r: 0.08 * S, fill: '#64748b' }, g);
        });
        lBox(0.40, 0.84, -0.52, 0.28, '#f8fafc', 3);
        break;
      case 'kitchen_bar': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, hw, -hd, hd, '#cbd5e1', 3);
        [-0.36, 0.36].forEach((sx) => {
          el('circle', { cx: sx * sX * S, cy: -(hd + 0.22) * S, r: 0.17 * S, fill: '#e2e8f0', stroke: strokeCol, 'stroke-width': sw }, g);
        });
        break;
      }
      case 'fridge':
        lBox(-0.36, 0.36, -0.37, 0.37, '#94a3b8', 2);
        el('line', { x1: -0.36 * sX * S, y1: -0.37 * S, x2: -0.36 * sX * S, y2: 0.37 * S, stroke: '#0f172a', 'stroke-width': 1.6 }, g);
        break;
      case 'dining_set_8':
        lBox(-0.48, 0.48, -1.02, 1.02, '#f8fafc', 3);
        [-0.64, 0.0, 0.64].forEach((cz) => {
          lBox(-0.88, -0.55, cz - 0.17, cz + 0.17, '#e2e8f0', 4);
          lBox(0.55, 0.88, cz - 0.17, cz + 0.17, '#e2e8f0', 4);
        });
        lBox(-0.17, 0.17, -1.42, -1.10, '#e2e8f0', 4);
        lBox(-0.17, 0.17, 1.10, 1.42, '#e2e8f0', 4);
        break;
      case 'dining_set_6':
        lBox(-0.40, 0.40, -0.70, 0.70, '#f8fafc', 3);
        [-0.38, 0.38].forEach((cz) => {
          lBox(-0.70, -0.46, cz - 0.16, cz + 0.16, '#e2e8f0', 4);
          lBox(0.46, 0.70, cz - 0.16, cz + 0.16, '#e2e8f0', 4);
        });
        break;
      case 'laundry_set':
        // Washing Machine (left) + Storage Shelving Rack (right)
        lBox(-0.68, -0.06, -0.32, 0.32, '#ffffff', 3);
        el('circle', { cx: -0.37 * sX * S, cy: 0, r: 0.18 * S, fill: '#dbeafe', stroke: strokeCol, 'stroke-width': sw }, g);
        lBox(0.04, 0.70, -0.30, 0.30, '#cbd5e1', 2);
        break;
      case 'dining_set_10':
        lBox(-0.50, 0.50, -1.25, 1.25, '#f8fafc', 3);
        [-0.95, -0.32, 0.32, 0.95].forEach((cy) => {
          lBox(-0.93, -0.58, cy - 0.18, cy + 0.18, '#e2e8f0', 4);
          lBox(0.58, 0.93, cy - 0.18, cy + 0.18, '#e2e8f0', 4);
        });
        lBox(-0.18, 0.18, -1.70, -1.35, '#e2e8f0', 4);
        lBox(-0.18, 0.18, 1.35, 1.70, '#e2e8f0', 4);
        break;
      case 'rug':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, 'rgba(226,232,240,0.45)', 3);
        break;
      case 'sofa3':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, '#e2e8f0', 4);
        lBox(-item.w / 2, item.w / 2, item.d / 2 - 0.20, item.d / 2, '#cbd5e1', 2);
        break;
      case 'bookcase': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, hw, -hd, hd, '#946b49', 1);
        const colors = ['#2563eb', '#b45309', '#15803d', '#7e22ce'];
        const span = Math.max(0.4, item.w - 0.14);
        const count = colors.length;
        const pitch = span / count;
        colors.forEach((col, i) => {
          const cx = -span / 2 + (i + 0.5) * pitch;
          const bw = Math.min(0.16, pitch * 0.72);
          lBox(cx - bw / 2, cx + bw / 2, -hd + 0.025, hd - 0.025, col, 1);
        });
        break;
      }
      case 'sectional_sofa': {
        const hw = item.w / 2, hd = item.d / 2, dep = 0.86;
        // North wing + East wing in local CAD (ly+ is North)
        lBox(-hw, hw, hd - dep, hd, '#e2e8f0', 4);
        lBox(hw - dep, hw, -hd, hd, '#e2e8f0', 4);
        // Backrests
        lBox(-hw, hw, hd - 0.20, hd, '#cbd5e1', 2);
        lBox(hw - 0.20, hw, -hd, hd, '#cbd5e1', 2);
        // Seat cushion seam lines
        lBox(-0.42, 0.28, hd - dep, hd - 0.20, 'none', 0);
        lBox(hw - dep, hw - 0.20, -0.75, 0.05, 'none', 0);
        break;
      }
      case 'coffee_table':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, '#f8fafc', 3);
        break;
      case 'lounge_chair':
        lBox(-0.28, 0.28, -0.30, 0.30, '#e2e8f0', 5);
        break;
      case 'queen_bed': {
        const hw = item.w / 2, hd = item.d / 2;
        const matLen = Math.min(1.905, item.w - 0.14);
        const matWid = Math.min(1.524, item.d - 0.09);
        const matX0 = -hw + 0.12, matX1 = matX0 + matLen, matZ = matWid / 2;
        lBox(-hw, hw, -hd, hd, '#e2e8f0', 3); // outer frame
        lBox(-hw, -hw + 0.12, -hd, hd, '#94a3b8', 2); // headboard
        lBox(matX0, matX1, -matZ, matZ, '#f8fafc', 2); // 75"x60" mattress
        lBox(matX0 + 0.06, matX0 + 0.46, 0.08, matZ - 0.10, '#e2e8f0', 3);
        lBox(matX0 + 0.06, matX0 + 0.46, -matZ + 0.10, -0.08, '#e2e8f0', 3);
        lBox(matX0 + matLen * 0.42, matX1 - 0.02, -matZ + 0.03, matZ - 0.03, '#eff6ff', 4);
        break;
      }
      case 'l_desk':
        lBox(-0.64, 0.63, 0.12, 0.62, '#e2e8f0', 2);
        lBox(-0.64, -0.14, -0.63, 0.12, '#e2e8f0', 2);
        el('circle', { cx: 0.23 * sX * S, cy: 0.23 * S, r: 0.21 * S, fill: '#cbd5e1', stroke: strokeCol, 'stroke-width': sw }, g);
        break;
      case 'desk':
        lBox(-0.30, 0.30, -0.42, 0.42, '#e2e8f0', 2);
        el('circle', { cx: -0.58 * sX * S, cy: 0, r: 0.19 * S, fill: '#cbd5e1', stroke: strokeCol, 'stroke-width': sw }, g);
        break;
      case 'desktop_desk':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, '#b88656', 2);
        lBox(-0.14, 0.14, 0.08, 0.18, '#1e293b', 1);
        lBox(-0.08, 0.08, 0.03, 0.08, '#93c5fd', 1);
        lBox(-0.18, 0.18, -0.14, -0.02, '#e2e8f0', 1);
        lBox(0.26, 0.39, -0.10, 0.12, '#64748b', 1);
        el('circle', { cx: 0, cy: 0.48 * S, r: 0.18 * S, fill: '#cbd5e1', stroke: strokeCol, 'stroke-width': sw }, g);
        break;
      case 'wardrobe':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, '#cbd5e1', 2);
        break;
      case 'indian_wc':
        lBox(-item.w / 2, item.w / 2, -item.d / 2, item.d / 2, '#ffffff', 7);
        lBox(-0.16, 0.16, -0.28, 0.28, '#cbd5e1', 7);
        lBox(-0.055, 0.055, -0.18, 0.18, '#64748b', 6);
        break;
      case 'wc':
        lBox(-0.38, 0.35, -0.25, 0.25, '#ffffff', 6);
        break;
      case 'tap':
        el('circle', { cx: 0, cy: 0, r: 0.06 * S, fill: '#94a3b8', stroke: strokeCol, 'stroke-width': sw }, g);
        el('line', { x1: 0, y1: 0, x2: 0, y2: 0.16 * S, stroke: '#475569', 'stroke-width': 1.2 }, g);
        break;
      case 'sink':
        lBox(-0.29, 0.29, -0.32, 0.32, '#ffffff', 6);
        break;
      case 'plant':
        el('circle', { cx: 0, cy: 0, r: 0.24 * S, fill: '#86efac', stroke: strokeCol, 'stroke-width': sw }, g);
        break;
    }
  }

  layoutState.furniture.forEach(drawItem2D);

  // Kitchen work triangle uses standing/access points matching Plan 1 (West) or Plan 2 (NE)
  const isPlan2 = currentPlanId === 'plan2';
  const kitchenTriangle = isPlan2
    ? [
      { id: 'fridge', hx: 1.70, hy: 12.10, label: 'ഫ്രിഡ്ജ്' },
      { id: 'hob', hx: 0.90, hy: 12.60, label: 'ഹോബ്' },
      { id: 'sink', hx: 2.85, hy: 12.85, label: 'സിങ്ക്' },
    ]
    : [
      { id: 'fridge', hx: -0.90, hy: 11.88, label: 'ഫ്രിഡ്ജ്' },
      { id: 'hob', hx: -2.00, hy: 9.85, label: 'ഹോബ്' },
      { id: 'sink', hx: -2.55, hy: 10.82, label: 'സിങ്ക്' },
    ];
  el('polyline', {
    points: [...kitchenTriangle, kitchenTriangle[0]].map((p) => `${tx(p.hx)},${ty(p.hy)}`).join(' '),
    fill: 'none', stroke: '#15803d', 'stroke-width': 1.5, 'stroke-dasharray': '5,4', opacity: 0.82,
  }, svg);
  kitchenTriangle.forEach((p) => {
    const px = tx(p.hx), py = ty(p.hy);
    el('circle', { cx: px, cy: py, r: 4, fill: '#16a34a', stroke: '#ffffff', 'stroke-width': 1.2 }, svg);
    textEl(p.label, { x: px + 8, y: py - 6, 'font-size': 8, 'font-weight': 800, fill: '#166534' }, svg);
  });
  (isPlan2
    ? [
      { from: 0, to: 1, x: 1.30, y: 12.35 },
      { from: 1, to: 2, x: 1.875, y: 12.725 },
      { from: 2, to: 0, x: 2.275, y: 12.475 },
    ]
    : [
      { from: 0, to: 1, x: -1.45, y: 10.86 },
      { from: 1, to: 2, x: -2.28, y: 10.33 },
      { from: 2, to: 0, x: -1.72, y: 11.35 },
    ]
  ).forEach((edge) => {
    const a = kitchenTriangle[edge.from], b = kitchenTriangle[edge.to];
    const distance = Math.hypot(a.hx - b.hx, a.hy - b.hy);
    textEl(fmtLenShort(distance), { x: tx(edge.x), y: ty(edge.y), 'font-size': 7, 'font-weight': 700, fill: '#166534' }, svg);
  });

  // ==================== WALLS WITH OPENING CUTOUTS ====================
  const wallG = el('g', { fill: '#1e293b' }, svg);
  activePlan.walls.forEach((sourceWall) => {
    const wall = movedWall(sourceWall);
    if (wall.curtain) {
      const y = ty((wall.y0 + wall.y1) / 2);
      el('line', { x1: tx(wall.x0), y1: y, x2: tx(wall.x1), y2: y, stroke: '#8b5cf6', 'stroke-width': 2, 'stroke-dasharray': '6,3' }, wallG);
      for (let i = 0; i < 15; i++) {
        const x = tx(wall.x0 + 0.08 + i * ((wall.x1 - wall.x0 - 0.16) / 14));
        el('path', { d: `M ${x - 3} ${y - 4} Q ${x + 3} ${y} ${x - 3} ${y + 4}`, fill: 'none', stroke: '#8b5cf6', 'stroke-width': 1 }, wallG);
      }
      textEl('CEILING CURTAIN', { x: (tx(wall.x0) + tx(wall.x1)) / 2, y: y - 8, 'font-size': 7.5, 'font-weight': 700, fill: '#7c3aed', 'text-anchor': 'middle' }, wallG);
      return;
    }
    const isH = (wall.x1 - wall.x0) >= (wall.y1 - wall.y0);
    const openings = [];
    activePlan.doors.map(movedDoor).filter((d) => d.wallId === wall.id).forEach((d) => openings.push({ s: isH ? d.x0 : d.y0, e: isH ? d.x1 : d.y1 }));
    activePlan.windows.map(movedWindow).filter((w) => w.wallId === wall.id).forEach((w) => openings.push({ s: isH ? w.x0 : w.y0, e: isH ? w.x1 : w.y1 }));
    openings.sort((a, b) => a.s - b.s);

    let cursor = isH ? wall.x0 : wall.y0;
    const end = isH ? wall.x1 : wall.y1;
    function emit(a, b) {
      if (b - a < 0.01) return;
      const r = isH ? rectFromHouse(a, b, wall.y0, wall.y1) : rectFromHouse(wall.x0, wall.x1, a, b);
      el('rect', { x: r.x, y: r.y, width: r.w, height: r.h }, wallG);
    }
    openings.forEach((op) => {
      emit(cursor, op.s);
      cursor = op.e;
    });
    emit(cursor, end);
  });

  // ==================== WINDOWS (TRIPLE LINE + TAG) ====================
  const winG = el('g', {}, svg);
  activePlan.windows.map(movedWindow).forEach((w) => {
    const r = w.orientation === 'H'
      ? rectFromHouse(w.x0, w.x1, w.y - 0.08, w.y + 0.08)
      : rectFromHouse(w.x - 0.08, w.x + 0.08, w.y0, w.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.2 }, winG);
    if (w.orientation === 'H') {
      el('line', { x1: r.x, y1: r.y + r.h / 2, x2: r.x + r.w, y2: r.y + r.h / 2, stroke: '#0369a1', 'stroke-width': 1 }, winG);
      textEl(w.id, { x: r.x + r.w / 2, y: w.y > 7 ? r.y - 5 : r.y + r.h + 10, 'font-size': 9, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, winG);
    } else {
      el('line', { x1: r.x + r.w / 2, y1: r.y, x2: r.x + r.w / 2, y2: r.y + r.h, stroke: '#0369a1', 'stroke-width': 1 }, winG);
      const isLeft = tx(w.x) < 0;
      textEl(w.id, { x: isLeft ? r.x - 10 : r.x + r.w + 10, y: r.y + r.h / 2 + 3, 'font-size': 9, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, winG);
    }
  });

  // ==================== DOORS (SWING ARC + TAG) ====================
  const doorG = el('g', {}, svg);
  activePlan.doors.map(movedDoor).forEach((d) => {
    if (d.openArch) {
      if (d.orientation === 'H') {
        const x0 = tx(d.x0), x1 = tx(d.x1), y0 = ty(d.y);
        el('line', { x1: x0, y1: y0, x2: x1, y2: y0, stroke: '#92400e', 'stroke-width': 1.6, 'stroke-dasharray': '4,3' }, doorG);
        textEl(d.id, { x: (x0 + x1) / 2, y: y0 + 11, 'font-size': 8, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
      } else {
        const px = tx(d.x), y0 = ty(d.y0), y1 = ty(d.y1);
        el('line', { x1: px, y1: y0, x2: px, y2: y1, stroke: '#92400e', 'stroke-width': 1.6, 'stroke-dasharray': '4,3' }, doorG);
        textEl(d.id, { x: px + (state.mirrorX ? -16 : 16), y: (y0 + y1) / 2 + 3, 'font-size': 7.5, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
      }
      return;
    }
    if (d.pocket && d.orientation === 'V') {
      const x = tx(d.x + (state.mirrorX ? -0.06 : 0.06));
      const y0 = ty(d.y0), y1 = ty(d.y1);
      el('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: '#92400e', 'stroke-width': 2 }, doorG);
      textEl(`${d.id} POCKET`, { x: x + (state.mirrorX ? -10 : 10), y: (y0 + y1) / 2 + 3, 'font-size': 7.5, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
      return;
    }
    if (d.orientation === 'H') {
      const len = (d.x1 - d.x0) * S;
      if (d.doubleDoor) {
        const half = len / 2;
        const xL = tx(d.x0), xR = tx(d.x1), y0 = ty(d.y);
        const dirY = -1; // +y in house = North = -Y in SVG
        el('line', { x1: xL, y1: y0, x2: xL, y2: y0 + dirY * half, stroke: '#92400e', 'stroke-width': 2 }, doorG);
        el('line', { x1: xR, y1: y0, x2: xR, y2: y0 + dirY * half, stroke: '#92400e', 'stroke-width': 2 }, doorG);
        const mx = (xL + xR) / 2;
        el('path', { d: `M ${mx} ${y0} A ${half} ${half} 0 0 ${state.mirrorX ? 1 : 0} ${xL} ${y0 + dirY * half}`, fill: 'none', stroke: '#b45309', 'stroke-dasharray': '3,3', 'stroke-width': 1 }, doorG);
        el('path', { d: `M ${mx} ${y0} A ${half} ${half} 0 0 ${state.mirrorX ? 0 : 1} ${xR} ${y0 + dirY * half}`, fill: 'none', stroke: '#b45309', 'stroke-dasharray': '3,3', 'stroke-width': 1 }, doorG);
        el('rect', { x: mx - 12, y: y0 + 5, width: 24, height: 13, rx: 3, fill: 'rgba(255,255,255,0.92)', stroke: '#b45309', 'stroke-width': 0.7 }, doorG);
        textEl(d.id, { x: mx, y: y0 + 14.5, 'font-size': 8.5, 'font-weight': 800, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
      } else {
        const hxHinge = d.hingeEnd === 'start' ? d.x0 : d.x1;
        const hxTip = d.hingeEnd === 'start' ? d.x1 : d.x0;
        const pxH = tx(hxHinge), pxT = tx(hxTip), py0 = ty(d.y);
        const dirY = d.swingDir === '+y' ? -1 : 1;
        el('line', { x1: pxH, y1: py0, x2: pxH, y2: py0 + dirY * len, stroke: '#92400e', 'stroke-width': 2 }, doorG);
        const sweep = (pxT > pxH ? 1 : 0) ^ (dirY < 0 ? 1 : 0);
        el('path', { d: `M ${pxT} ${py0} A ${len} ${len} 0 0 ${sweep} ${pxH} ${py0 + dirY * len}`, fill: 'none', stroke: '#b45309', 'stroke-dasharray': '3,3', 'stroke-width': 1 }, doorG);
        textEl(d.id, { x: (pxH + pxT) / 2, y: py0 + dirY * 14, 'font-size': 9, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
      }
    } else {
      const len = (d.y1 - d.y0) * S;
      const hyHinge = d.hingeEnd === 'start' ? d.y0 : d.y1;
      const hyTip = d.hingeEnd === 'start' ? d.y1 : d.y0;
      const pyH = ty(hyHinge), pyT = ty(hyTip), px0 = tx(d.x);
      const dirX = (d.swingDir === '-x' ? -1 : 1) * (state.mirrorX ? -1 : 1);
      el('line', { x1: px0, y1: pyH, x2: px0 + dirX * len, y2: pyH, stroke: '#92400e', 'stroke-width': 2 }, doorG);
      const sweep = (dirX > 0 ? 1 : 0) ^ (pyT < pyH ? 1 : 0);
      el('path', { d: `M ${px0} ${pyT} A ${len} ${len} 0 0 ${sweep} ${px0 + dirX * len} ${pyH}`, fill: 'none', stroke: '#b45309', 'stroke-dasharray': '3,3', 'stroke-width': 1 }, doorG);
      textEl(d.id, { x: px0 + dirX * 16, y: (pyH + pyT) / 2 + 3, 'font-size': 9, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, doorG);
    }
  });

  // ==================== ROOM LABELS & DIMENSIONS ====================
  const lblG = el('g', {}, svg);
  stats.roomStats.forEach((r) => {
    const sd = r.id === 'staircase' ? archDelta('stair') : { x: 0, y: 0 };
    const rd = r.id === 'common_bath' ? archDelta('commonBath') : { x: 0, y: 0 };
    const cx = r.id === 'staircase' ? tx(2.35 + sd.x) : tx((r.x0 + r.x1) / 2 + rd.x);
    const cy = r.id === 'staircase' ? ty(7.58 + sd.y) : ty((r.y0 + r.y1) / 2 + rd.y);
    const roomPxW = (r.x1 - r.x0) * S;
    const isNarrow = r.id === 'common_bath';
    const boxW = isNarrow ? 50 : Math.min(136, Math.max(76, roomPxW - 8));
    const boxH = isNarrow ? 34 : 44;
    const fTitle = boxW < 88 ? 7.8 : 9.6;
    const fSub = boxW < 88 ? 7.2 : 8.6;
    el('rect', {
      x: cx - boxW / 2,
      y: cy - boxH / 2,
      width: boxW,
      height: boxH,
      rx: 4,
      fill: 'rgba(255,255,255,0.9)',
      stroke: '#94a3b8',
      'stroke-width': 0.9,
    }, lblG);
    textEl(r.shortName.toUpperCase(), { x: cx, y: cy - (isNarrow ? 6 : 8), 'font-size': fTitle, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, lblG);
    if (!isNarrow) {
      textEl(`${fmtLenShort(r.widthM)} × ${fmtLenShort(r.lengthM)}`, { x: cx, y: cy + 5, 'font-size': fSub, 'font-weight': 600, fill: '#334155', 'text-anchor': 'middle' }, lblG);
      textEl(fmtArea(r.areaSqM, r.areaSqFt), { x: cx, y: cy + 16, 'font-size': fSub + 0.4, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, lblG);
    } else {
      textEl(`${r.areaSqFt} sf`, { x: cx, y: cy + 8, 'font-size': 7.5, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, lblG);
    }
  });

  // Porch label
  const pcx = tx((PORCH.x0 + PORCH.x1) / 2);
  const pcy = ty((PORCH.y0 + PORCH.y1) / 2);
  el('rect', { x: pcx - 78, y: pcy - 24, width: 156, height: 48, rx: 5, fill: 'rgba(255,255,255,0.92)', stroke: '#94a3b8', 'stroke-width': 0.9 }, lblG);
  textEl('SIT-OUT PORCH', { x: pcx, y: pcy - 9, 'font-size': 9.5, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, lblG);
  textEl(`${fmtLenShort(HOUSE.porchWidthM)} × ${fmtLenShort(HOUSE.porchDepthM)}`, { x: pcx, y: pcy + 4, 'font-size': 8.5, 'font-weight': 600, fill: '#334155', 'text-anchor': 'middle' }, lblG);
  textEl(fmtArea(stats.porchSqM, stats.porchSqFt), { x: pcx, y: pcy + 17, 'font-size': 9, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, lblG);

  // ==================== OUTER DIMENSION CHAINS ====================
  const xMin = Math.min(tx(-3.65), tx(3.65));
  const xMax = Math.max(tx(-3.65), tx(3.65));
  const yTop = ty(14.50);
  const yBotMain = ty(0.0);
  const yBotPorch = ty(-1.60);

  // North Overall Width
  drawDimLine(svg, xMin, yTop - 38, xMax, yTop - 38, `OVERALL WIDTH: ${fmtLen(HOUSE.widthM)}`, -8, false);
  // North Wing Splits
  drawDimLine(svg, tx(-3.45), yTop - 18, tx(0.15), yTop - 18, fmtLenShort(3.60), -6, false);
  drawDimLine(svg, tx(0.30), yTop - 18, tx(3.45), yTop - 18, fmtLenShort(3.15), -6, false);

  // South Overall Width + Porch Width
  drawDimLine(svg, xMin, yBotPorch + 66, xMax, yBotPorch + 66, `MAIN HOUSE: ${fmtLen(HOUSE.widthM)}`, 14, false);
  drawDimLine(svg, Math.min(tx(PORCH.x0), tx(PORCH.x1)), yBotPorch + 40, Math.max(tx(PORCH.x0), tx(PORCH.x1)), yBotPorch + 40, `PORCH: ${fmtLenShort(HOUSE.porchWidthM)}`, 13, false);

  // Left & Right Vertical Dimension Chains (Rooms on Private Wing vs Zones on Public Wing)
  const privateX = state.mirrorX ? xMax + 34 : xMin - 34;
  const privateOverallX = state.mirrorX ? xMax + 66 : xMin - 66;
  const publicX = state.mirrorX ? xMin - 34 : xMax + 34;
  const publicOverallX = state.mirrorX ? xMin - 66 : xMax + 66;

  // Private-wing room lengths (Bed 1 -> bath pair -> Bed 2 -> Bed 3 -> rear Bath 3/laundry band)
  [
    [0.20, 3.5667],
    [3.6667, 5.4667],
    [5.5667, 8.9334],
    [9.0334, 12.40],
    [12.50, 14.30],
  ].forEach(([a, b]) => {
    drawDimLine(svg, privateX, ty(a), privateX, ty(b), fmtLenShort(b - a), state.mirrorX ? 12 : -7, true);
  });
  drawDimLine(svg, privateOverallX, yBotMain, privateOverallX, yTop, `MAIN LENGTH: ${fmtLen(HOUSE.lengthM)}`, state.mirrorX ? 13 : -9, true);

  // Public wing zone lengths (Porch -> Living -> Stair/Common WC -> Dining -> Open Kitchen)
  [
    [-1.60, 0.00],
    [0.20, 4.80],
    [4.80, 8.05],
    [8.05, 11.25],
    [11.25, 14.30],
  ].forEach(([a, b]) => {
    drawDimLine(svg, publicX, ty(a), publicX, ty(b), fmtLenShort(b - a), state.mirrorX ? -7 : 12, true);
  });
  drawDimLine(svg, publicOverallX, yBotPorch, publicOverallX, yTop, `TOTAL W/ PORCH: ${fmtLen(HOUSE.lengthM + HOUSE.porchDepthM)}`, state.mirrorX ? -9 : 13, true);
  if (state.editMode) {
    const sd = archDelta('stair');
    const sr = rectFromHouse(1.25 + sd.x, 3.45 + sd.x, 4.85 + sd.y, 8.05 + sd.y);
    el('rect', { x: sr.x, y: sr.y, width: sr.w, height: sr.h, fill: 'transparent', 'pointer-events': 'all', 'data-arch-id': 'stair', style: 'cursor:move' }, svg);
    const bd = archDelta('commonBath');
    const br = rectFromHouse(2.25 + bd.x, 3.45 + bd.x, 4.68 + bd.y, 6.15 + bd.y);
    el('rect', { x: br.x, y: br.y, width: br.w, height: br.h, fill: 'transparent', 'pointer-events': 'all', 'data-arch-id': 'commonBath', style: 'cursor:move' }, svg);
    [...activePlan.doors.map(movedDoor), ...activePlan.windows.map(movedWindow)].forEach((opening) => {
      const hit = openingHitBounds(opening);
      el('rect', { x: hit.x, y: hit.y, width: hit.w, height: hit.h, fill: '#f59e0b', 'fill-opacity': 0.025, stroke: '#d97706', 'stroke-opacity': 0.35, 'stroke-width': 0.7, 'stroke-dasharray': '3,2', 'pointer-events': 'all', 'data-opening-id': opening.id, style: 'cursor:move' }, svg);
    });
  }
}

function renderSitePlanSVG() {
  const host = document.getElementById('siteplan-host');
  host.innerHTML = '';

  const stats = computeAreaStats(currentPlanId);
  // Scale: 1 m = 24 px
  const K = 24;
  const vbX = -210, vbY = -660, vbW = 420, vbH = 735;
  const svg = el('svg', {
    id: 'siteplan-svg',
    viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`,
    xmlns: NS,
  }, host);

  const sx = (x) => x * K;
  const sy = (y) => -y * K;

  // Road strips (West Road Side + South Front Street)
  el('rect', { x: -190, y: sy(25.2), width: 65, height: 26.5 * K, fill: '#334155' }, svg);
  textEl('24.56 m (ROAD SIDE — WEST)', {
    x: -160,
    y: sy(12.275),
    fill: '#f8fafc',
    'font-size': 11,
    'font-weight': 700,
    'text-anchor': 'middle',
    transform: `rotate(-90 -160 ${sy(12.275)})`,
  }, svg);

  el('rect', { x: -190, y: sy(0) + 12, width: 380, height: 42, fill: '#334155' }, svg);
  textEl(`FRONT ACCESS ROAD — SOUTH (${PLOT.frontSouthM} m)`, {
    x: 0,
    y: sy(0) + 37,
    fill: '#f8fafc',
    'font-size': 10.5,
    'font-weight': 700,
    'text-anchor': 'middle',
  }, svg);

  // Trapezoidal Plot Polygon
  const pts = PLOT.corners.map((c) => `${sx(c.x)},${sy(c.y)}`).join(' ');
  el('polygon', { points: pts, fill: '#dcfce7', stroke: '#15803d', 'stroke-width': 2.5 }, svg);

  const hxOff = layoutState.housePlacement.xOffsetM;
  const hyOff = layoutState.housePlacement.yOffsetM;
  const frontYardM = Math.max(0, hyOff - HOUSE.porchDepthM);
  const rearYardM = Math.max(0, PLOT.depthM - (hyOff + HOUSE.lengthM));
  const halfWFront = getPlotHalfWidthAtY(hyOff);
  const halfWRear = getPlotHalfWidthAtY(hyOff + HOUSE.lengthM);
  const westClearMin = Math.max(0, +(halfWFront - HOUSE.widthM / 2 + hxOff).toFixed(2));
  const westClearMax = Math.max(0, +(halfWRear - HOUSE.widthM / 2 + hxOff).toFixed(2));
  const eastClearMin = Math.max(0, +(halfWFront - HOUSE.widthM / 2 - hxOff).toFixed(2));
  const eastClearMax = Math.max(0, +(halfWRear - HOUSE.widthM / 2 - hxOff).toFixed(2));

  // Driveway pad in South front yard
  const dX0 = (state.mirrorX ? -HOUSE.porchX1 : HOUSE.porchX0) + hxOff;
  const dX1 = (state.mirrorX ? -HOUSE.porchX0 : HOUSE.porchX1) + hxOff;
  const dxMin = Math.min(sx(dX0), sx(dX1)) - 10;
  const dw = Math.abs(sx(dX1) - sx(dX0)) + 16;
  el('rect', { x: dxMin, y: sy(frontYardM), width: dw, height: frontYardM * K, fill: '#e2e8f0', stroke: '#94a3b8', 'stroke-dasharray': '4,3' }, svg);
  if (frontYardM > 1.4) {
    textEl('PARKING / DRIVEWAY', { x: dxMin + dw / 2, y: sy(frontYardM / 2), 'font-size': 8.5, 'font-weight': 700, fill: '#475569', 'text-anchor': 'middle' }, svg);
  }

  // Draggable House + Porch group
  const houseSiteG = el('g', { id: 'site-house-group', style: state.editMode ? 'cursor: move;' : '' }, svg);

  // Main House Footprint on Plot
  const hx = sx(-3.65 + hxOff), hy = sy(hyOff + HOUSE.lengthM);
  const hw = HOUSE.widthM * K, hh = HOUSE.lengthM * K;
  el('rect', { x: hx, y: hy, width: hw, height: hh, fill: '#3b82f6', 'fill-opacity': 0.22, stroke: state.editMode ? '#d97706' : '#1d4ed8', 'stroke-width': state.editMode ? 2.6 : 2 }, houseSiteG);

  // Porch Footprint on Plot
  const px0 = (state.mirrorX ? -PORCH.x1 : PORCH.x0) + hxOff;
  const px1 = (state.mirrorX ? -PORCH.x0 : PORCH.x1) + hxOff;
  el('rect', {
    x: Math.min(sx(px0), sx(px1)),
    y: sy(hyOff),
    width: Math.abs(sx(px1) - sx(px0)),
    height: HOUSE.porchDepthM * K,
    fill: '#f59e0b',
    'fill-opacity': 0.28,
    stroke: '#b45309',
    'stroke-width': 1.8,
  }, houseSiteG);

  textEl('PROPOSED HOUSE', { x: sx(hxOff), y: sy(hyOff + 7.6), 'font-size': 11, 'font-weight': 800, fill: '#1e3a8a', 'text-anchor': 'middle' }, houseSiteG);
  textEl(`${HOUSE.widthM.toFixed(2)} m × ${HOUSE.lengthM.toFixed(2)} m`, { x: sx(hxOff), y: sy(hyOff + 6.7), 'font-size': 9.5, 'font-weight': 700, fill: '#1e40af', 'text-anchor': 'middle' }, houseSiteG);
  textEl(`Uses ${stats.usedPct}% of Plot`, { x: sx(hxOff), y: sy(hyOff + 5.8), 'font-size': 9.5, 'font-weight': 700, fill: '#1e40af', 'text-anchor': 'middle' }, houseSiteG);

  // Setback Arrows
  const frontSetbackX = (state.mirrorX ? 2.1 : -2.1) * K + sx(hxOff) * 0.5;
  el('line', { x1: frontSetbackX, y1: sy(0), x2: frontSetbackX, y2: sy(frontYardM), stroke: '#0f172a', 'stroke-width': 1.3, 'stroke-dasharray': '3,2' }, svg);
  el('line', { x1: frontSetbackX - 5, y1: sy(0), x2: frontSetbackX + 5, y2: sy(0), stroke: '#0f172a', 'stroke-width': 1.3 }, svg);
  el('line', { x1: frontSetbackX - 5, y1: sy(frontYardM), x2: frontSetbackX + 5, y2: sy(frontYardM), stroke: '#0f172a', 'stroke-width': 1.3 }, svg);
  textEl(`${frontYardM.toFixed(2)} m`, { x: frontSetbackX, y: sy(frontYardM * 0.56), 'font-size': 9, 'font-weight': 800, fill: '#166534', 'text-anchor': 'middle' }, svg);
  textEl('Front Lawn', { x: frontSetbackX, y: sy(frontYardM * 0.42), 'font-size': 8.5, 'font-weight': 700, fill: '#166534', 'text-anchor': 'middle' }, svg);

  // Rear North setback
  el('line', { x1: sx(hxOff), y1: sy(hyOff + HOUSE.lengthM), x2: sx(hxOff), y2: sy(24.55), stroke: '#0f172a', 'stroke-width': 1.3, 'stroke-dasharray': '3,2' }, svg);
  textEl(`${rearYardM.toFixed(2)} m Rear Yard (${fmtFeetInches(rearYardM)})`, { x: 0, y: sy((hyOff + HOUSE.lengthM + 24.55) / 2), 'font-size': 9.5, 'font-weight': 700, fill: '#166534', 'text-anchor': 'middle' }, svg);

  // Side Setbacks (West & East) rotated inside the green setback corridors
  const sWLblX = sx((-4.78 - 3.65 + hxOff) / 2), sWLblY = sy(hyOff + 7.25);
  el('line', { x1: sx(-4.78), y1: sy(hyOff + 4.8), x2: sx(-3.65 + hxOff), y2: sy(hyOff + 4.8), stroke: '#0f172a', 'stroke-width': 1.2 }, svg);
  textEl(`${westClearMin.toFixed(2)}–${westClearMax.toFixed(2)} m Setback`, {
    x: sWLblX,
    y: sWLblY,
    'font-size': 8.2,
    'font-weight': 700,
    fill: '#14532d',
    'text-anchor': 'middle',
    transform: `rotate(-90 ${sWLblX} ${sWLblY})`,
  }, svg);

  const sELblX = sx((3.65 + hxOff + 4.78) / 2), sELblY = sy(hyOff + 7.25);
  el('line', { x1: sx(3.65 + hxOff), y1: sy(hyOff + 4.8), x2: sx(4.78), y2: sy(hyOff + 4.8), stroke: '#0f172a', 'stroke-width': 1.2 }, svg);
  textEl(`${eastClearMin.toFixed(2)}–${eastClearMax.toFixed(2)} m Setback`, {
    x: sELblX,
    y: sELblY,
    'font-size': 8.2,
    'font-weight': 700,
    fill: '#14532d',
    'text-anchor': 'middle',
    transform: `rotate(-90 ${sELblX} ${sELblY})`,
  }, svg);

  // Plot Outer Labels
  textEl(`BACK (NORTH) • ${PLOT.backNorthM} m (${fmtFeetInches(PLOT.backNorthM)})`, { x: 0, y: sy(24.55) - 12, 'font-size': 10.5, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, svg);
  textEl(`EAST • ${PLOT.eastM} m`, {
    x: sx(4.97) + 18,
    y: sy(12.275),
    'font-size': 10.5,
    'font-weight': 800,
    fill: '#0f172a',
    'text-anchor': 'middle',
    transform: `rotate(-90 ${sx(4.97) + 18} ${sy(12.275)})`,
  }, svg);

  // Plot area badge
  el('rect', { x: -85, y: sy(19.2), width: 170, height: 24, rx: 4, fill: 'rgba(255,255,255,0.9)', stroke: '#15803d' }, svg);
  textEl(`PLOT: 5.735 CENTS (${PLOT.areaSqFt.toLocaleString()} sq.ft)`, { x: 0, y: sy(18.6), 'font-size': 9.5, 'font-weight': 800, fill: '#166534', 'text-anchor': 'middle' }, svg);

  // Compass North Arrow (top-right corner)
  const cxN = 165, cyN = -620;
  el('circle', { cx: cxN, cy: cyN, r: 18, fill: '#fff', stroke: '#0f172a', 'stroke-width': 1.4 }, svg);
  el('polygon', { points: `${cxN},${cyN - 13} ${cxN - 6},${cyN + 4} ${cxN},${cyN} ${cxN + 6},${cyN + 4}`, fill: '#dc2626' }, svg);
  textEl('N', { x: cxN, y: cyN + 14, 'font-size': 9, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, svg);
}

function renderTables() {
  const stats = computeAreaStats(currentPlanId);

  // KPI strip
  document.getElementById('kpi-plot').textContent = `${PLOT.areaCents} Cents`;
  document.getElementById('kpi-plot-sub').textContent = `${PLOT.areaSqFt.toLocaleString()} sq.ft (${PLOT.areaSqM} m²)`;

  document.getElementById('kpi-built').textContent = `${stats.totalBuiltSqFt.toLocaleString()} sq.ft`;
  document.getElementById('kpi-built-sub').textContent = `${stats.totalBuiltSqM} m² • ${stats.usedCents} Cents (${stats.usedPct}% used)`;

  document.getElementById('kpi-carpet').textContent = `${stats.carpetSqFt.toLocaleString()} sq.ft`;
  document.getElementById('kpi-carpet-sub').textContent = `${stats.carpetSqM} m² net indoor rooms + ${stats.porchSqFt} sq.ft porch`;

  document.getElementById('kpi-open').textContent = `${stats.openSqFt.toLocaleString()} sq.ft (${stats.openPct}%)`;
  document.getElementById('kpi-open-sub').textContent = `${stats.openSqM} m² • ${stats.openCents} Cents kept open`;

  // Room Schedule Table
  const tbody = document.getElementById('room-tbody');
  tbody.innerHTML = '';
  stats.roomStats.forEach((r) => {
    const tr = document.createElement('tr');
    const share = ((r.areaSqM / stats.carpetSqM) * 100).toFixed(1);
    tr.innerHTML = `
      <td><strong>${r.name}</strong></td>
      <td>${r.widthM.toFixed(2)} m × ${r.lengthM.toFixed(2)} m</td>
      <td>${fmtFeetInches(r.widthM)} × ${fmtFeetInches(r.lengthM)}</td>
      <td class="num">${r.areaSqM.toFixed(2)}</td>
      <td class="num"><strong>${r.areaSqFt.toFixed(1)}</strong></td>
      <td class="num">${share}%</td>
    `;
    tbody.appendChild(tr);
  });

  // Porch row + Wall/Plinth row in tfoot
  const wallDiffM = +(stats.mainFootprintSqM - stats.carpetSqM).toFixed(2);
  const wallDiffFt = +(stats.mainFootprintSqFt - stats.carpetSqFt).toFixed(1);
  document.getElementById('room-tfoot').innerHTML = `
    <tr>
      <td><strong>Net Indoor Carpet Area (${stats.roomStats.length} Zones)</strong></td>
      <td colspan="2">—</td>
      <td class="num">${stats.carpetSqM.toFixed(2)}</td>
      <td class="num">${stats.carpetSqFt.toFixed(1)}</td>
      <td class="num">100%</td>
    </tr>
    <tr>
      <td>Exterior &amp; Interior Wall Thickness Allowance</td>
      <td colspan="2">20 cm ext / 15 cm spine / 10 cm part.</td>
      <td class="num">${wallDiffM.toFixed(2)}</td>
      <td class="num">${wallDiffFt.toFixed(1)}</td>
      <td class="num">—</td>
    </tr>
    <tr>
      <td>Front Sit-Out Porch (Covered)</td>
      <td>${HOUSE.porchWidthM.toFixed(2)} m × ${HOUSE.porchDepthM.toFixed(2)} m</td>
      <td>${fmtFeetInches(HOUSE.porchWidthM)} × ${fmtFeetInches(HOUSE.porchDepthM)}</td>
      <td class="num">${stats.porchSqM.toFixed(2)}</td>
      <td class="num">${stats.porchSqFt.toFixed(1)}</td>
      <td class="num">—</td>
    </tr>
    <tr>
      <td><strong>TOTAL BUILT-UP PLINTH AREA</strong></td>
      <td colspan="2">Main ${HOUSE.widthM}m × ${HOUSE.lengthM}m + Porch</td>
      <td class="num"><strong>${stats.totalBuiltSqM.toFixed(2)}</strong></td>
      <td class="num"><strong>${stats.totalBuiltSqFt.toFixed(1)}</strong></td>
      <td class="num"><strong>${stats.usedPct}% plot</strong></td>
    </tr>
  `;

  // Door & Window Schedule
  const dwBody = document.getElementById('dw-tbody');
  dwBody.innerHTML = '';
  activePlan.doors.forEach((d) => {
    const w = d.orientation === 'H' ? d.x1 - d.x0 : d.y1 - d.y0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${d.id}</strong></td>
      <td>${d.doubleDoor ? 'Double Teak Main Door' : d.openArch ? 'Framed Open Archway' : 'Flush Panel Door'}</td>
      <td>${w.toFixed(2)} m × ${d.height.toFixed(2)} m</td>
      <td>${fmtFeetInches(w)} × ${fmtFeetInches(d.height)}</td>
    `;
    dwBody.appendChild(tr);
  });
  activePlan.windows.forEach((w) => {
    const wid = w.orientation === 'H' ? w.x1 - w.x0 : w.y1 - w.y0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${w.id}</strong></td>
      <td>${w.id.startsWith('V') ? 'Bathroom Louvered Ventilator' : '2-Track Glazed Window'}</td>
      <td>${wid.toFixed(2)} m × ${w.height.toFixed(2)} m (Sill ${w.sill.toFixed(2)}m)</td>
      <td>${fmtFeetInches(wid)} × ${fmtFeetInches(w.height)}</td>
    `;
    dwBody.appendChild(tr);
  });
}

function updateSel2DLabel() {
  const lbl = document.getElementById('sel-2d-name');
  const flipBtn = document.getElementById('btn-2d-flip');
  const item = layoutState.furniture.find((f) => f.id === state.selectedFurnitureId);
  if (flipBtn) flipBtn.classList.toggle('active', Boolean(item?.flipX));
  if (!lbl) return;
  lbl.textContent = item ? `${item.name} (${item.hx.toFixed(2)}m, ${item.hy.toFixed(2)}m • ${item.rotDeg || 0}°${item.flipX ? ' • Flipped' : ''})` : 'No item selected';
}

function svgClientToCoords(svgEl, clientX, clientY) {
  const pt = svgEl.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const ctm = svgEl.getScreenCTM();
  return ctm ? pt.matrixTransform(ctm.inverse()) : { x: 0, y: 0 };
}

function attach2DDragHandlers() {
  if (!state.editMode) return;
  const floorSvg = document.getElementById('floorplan-svg');
  const siteSvg = document.getElementById('siteplan-svg');
  const sX = state.mirrorX ? -1 : 1;

  if (floorSvg) {
    let dragItem = null;
    let dragArchitecture = null;
    let dragOpeningId = null;
    let architecturePreview = null;
    let openingPreview = null;
    let openingStartOffset = 0;
    let startPt = null;
    let origHx = 0, origHy = 0;

    floorSvg.addEventListener('pointerdown', (e) => {
      const openingTarget = e.target.closest?.('[data-opening-id]');
      if (openingTarget) {
        dragOpeningId = openingTarget.getAttribute('data-opening-id');
        const opening = [...activePlan.doors, ...activePlan.windows].find((item) => item.id === dragOpeningId);
        if (!opening) { dragOpeningId = null; return; }
        openingStartOffset = layoutState.openings?.[dragOpeningId]?.offsetM || 0;
        startPt = svgClientToCoords(floorSvg, e.clientX, e.clientY);
        const bounds = openingHitBounds(currentOpening(opening));
        openingPreview = el('rect', { x: bounds.x, y: bounds.y, width: bounds.w, height: bounds.h, fill: '#f59e0b', 'fill-opacity': 0.15, stroke: '#d97706', 'stroke-width': 2, 'stroke-dasharray': '5,3', 'pointer-events': 'none' }, floorSvg);
        floorSvg.setPointerCapture(e.pointerId);
        return;
      }
      const archTarget = e.target.closest?.('[data-arch-id]');
      if (archTarget) {
        const id = archTarget.getAttribute('data-arch-id');
        const pos = layoutState.architecture[id];
        if (!pos) return;
        dragArchitecture = id;
        origHx = pos.hx;
        origHy = pos.hy;
        startPt = svgClientToCoords(floorSvg, e.clientX, e.clientY);
        const isStair = id === 'stair';
        const bounds = isStair
          ? { x0: -1.10, x1: 1.10, y0: -1.60, y1: 1.60 }
          : { x0: -0.65, x1: 0.55, y0: -0.745, y1: 0.725 };
        const previewRect = rectFromHouse(pos.hx + bounds.x0, pos.hx + bounds.x1, pos.hy + bounds.y0, pos.hy + bounds.y1);
        architecturePreview = el('rect', { x: previewRect.x, y: previewRect.y, width: previewRect.w, height: previewRect.h, fill: '#f59e0b', 'fill-opacity': 0.18, stroke: '#d97706', 'stroke-width': 2, 'stroke-dasharray': '7,4', 'pointer-events': 'none' }, floorSvg);
        floorSvg.setPointerCapture(e.pointerId);
        return;
      }
      const targetG = e.target.closest?.('[data-fid]');
      if (!targetG) {
        state.selectedFurnitureId = null;
        updateSel2DLabel();
        renderFloorPlanSVG();
        attach2DDragHandlers();
        return;
      }
      const fid = targetG.getAttribute('data-fid');
      const item = layoutState.furniture.find((f) => f.id === fid);
      if (!item) return;
      state.selectedFurnitureId = fid;
      dragItem = item;
      origHx = item.hx;
      origHy = item.hy;
      startPt = svgClientToCoords(floorSvg, e.clientX, e.clientY);
      floorSvg.setPointerCapture(e.pointerId);
      updateSel2DLabel();
    });

    floorSvg.addEventListener('pointermove', (e) => {
      if ((!dragItem && !dragArchitecture && !dragOpeningId) || !startPt) return;
      const cur = svgClientToCoords(floorSvg, e.clientX, e.clientY);
      const dxM = ((cur.x - startPt.x) / S) * sX;
      const dyM = -(cur.y - startPt.y) / S;
      if (dragArchitecture) {
        const pos = layoutState.architecture[dragArchitecture];
        const minX = dragArchitecture === 'stair' ? 2.35 : 2.90;
        const maxX = dragArchitecture === 'stair' ? 2.35 : 2.90;
        const minY = dragArchitecture === 'stair' ? 6.45 : 5.425;
        const maxY = dragArchitecture === 'stair' ? 6.65 : 5.60;
        pos.hx = Math.round(Math.max(minX, Math.min(maxX, origHx + dxM)) * 10) / 10;
        pos.hy = Math.round(Math.max(minY, Math.min(maxY, origHy + dyM)) * 10) / 10;
        if (architecturePreview) {
          const isStair = dragArchitecture === 'stair';
          const bounds = isStair
            ? { x0: -1.10, x1: 1.10, y0: -1.60, y1: 1.60 }
            : { x0: -0.65, x1: 0.55, y0: -0.745, y1: 0.725 };
          const rr = rectFromHouse(pos.hx + bounds.x0, pos.hx + bounds.x1, pos.hy + bounds.y0, pos.hy + bounds.y1);
          architecturePreview.setAttribute('x', rr.x);
          architecturePreview.setAttribute('y', rr.y);
        }
        return;
      }
      if (dragOpeningId) {
        const opening = [...activePlan.doors, ...activePlan.windows].find((item) => item.id === dragOpeningId);
        const movement = opening?.orientation === 'H' ? dxM : dyM;
        setOpeningOffset(dragOpeningId, openingStartOffset + movement);
        const bounds = openingHitBounds(currentOpening(opening));
        openingPreview?.setAttribute('x', bounds.x);
        openingPreview?.setAttribute('y', bounds.y);
        return;
      }
      dragItem.hx = Math.round(Math.max(-4.0, Math.min(4.0, origHx + dxM)) * 10) / 10;
      dragItem.hy = Math.round(Math.max(-2.0, Math.min(15.0, origHy + dyM)) * 10) / 10;
      const g = floorSvg.querySelector(`[data-fid="${dragItem.id}"]`);
      if (g) g.setAttribute('transform', `translate(${tx(dragItem.hx)}, ${ty(dragItem.hy)}) rotate(${(dragItem.rotDeg || 0) * (state.mirrorX ? -1 : 1)})`);
      updateSel2DLabel();
    });

    floorSvg.addEventListener('pointerup', (e) => {
      if (dragOpeningId) {
        saveLayoutState(layoutState, currentPlanId);
        openingPreview?.remove();
        openingPreview = null;
        dragOpeningId = null;
        startPt = null;
        renderFloorPlanSVG();
        attach2DDragHandlers();
        return;
      }
      if (dragArchitecture) {
        saveLayoutState(layoutState, currentPlanId);
        architecturePreview?.remove();
        architecturePreview = null;
        dragArchitecture = null;
        startPt = null;
        renderFloorPlanSVG();
        attach2DDragHandlers();
        return;
      }
      if (dragItem) {
        saveLayoutState(layoutState, currentPlanId);
        dragItem = null;
        renderFloorPlanSVG();
        attach2DDragHandlers();
      }
    });
  }

  if (siteSvg) {
    let draggingSite = false;
    let startPt = null;
    let origX = 0, origY = 0;
    const K = 24;

    siteSvg.addEventListener('pointerdown', (e) => {
      if (!e.target.closest?.('#site-house-group')) return;
      draggingSite = true;
      origX = layoutState.housePlacement.xOffsetM;
      origY = layoutState.housePlacement.yOffsetM;
      startPt = svgClientToCoords(siteSvg, e.clientX, e.clientY);
      siteSvg.setPointerCapture(e.pointerId);
    });

    siteSvg.addEventListener('pointermove', (e) => {
      if (!draggingSite || !startPt) return;
      const cur = svgClientToCoords(siteSvg, e.clientX, e.clientY);
      const dx = (cur.x - startPt.x) / K;
      const dy = -(cur.y - startPt.y) / K;
      const ny = Math.round(Math.max(3.6, Math.min(9.6, origY + dy)) * 10) / 10;
      const maxShift = Math.max(0.1, getPlotHalfWidthAtY(ny) - HOUSE.widthM / 2 - 0.25);
      const nx = Math.round(Math.max(-maxShift, Math.min(maxShift, origX + dx)) * 20) / 20;
      layoutState.housePlacement.xOffsetM = nx;
      layoutState.housePlacement.yOffsetM = ny;
      renderSitePlanSVG();
      attach2DDragHandlers();
    });

    siteSvg.addEventListener('pointerup', () => {
      if (draggingSite) {
        draggingSite = false;
        saveLayoutState(layoutState, currentPlanId);
      }
    });
  }
}

function syncPlanChrome2D() {
  document.querySelectorAll('.plan-pill[data-plan]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.plan === currentPlanId);
  });
  const badge = document.getElementById('plan-badge-2d');
  if (badge) badge.textContent = activePlan.title;
  const sub = document.getElementById('plan-subtitle-2d');
  if (sub) sub.textContent = `${activePlan.badge} • 5.735 Cents Plot`;
  document.querySelectorAll('a[href^="index.html"]').forEach((link) => {
    link.setAttribute('href', `index.html?plan=${currentPlanId}`);
  });
  const notesEl = document.getElementById('plan-notes-2d');
  if (notesEl) {
    notesEl.innerHTML = currentPlanId === 'plan2'
      ? `<strong>Architectural Notes (Plan 2):</strong>
      (1) This <strong>3-bedroom plan keeps all 3 bedrooms equal in size (3.60 × 3.37 m / 130.6 sq.ft) and all 3 attached bathrooms identical (1.75 × 1.80 m / 33.9 sq.ft)</strong>, plus the sunken under-stair guest WC and laundry/storage room. Roughly <strong>52% of the 5.735-cent site</strong> stays open.
      (2) The compact <strong>rear-start stair</strong> begins halfway at y = 6.05 m, climbs 4 steps north, turns right across rectangular landing steps, and rises south directly over the <strong>sunken under-stair common WC (−0.32 m)</strong>. The living room includes the built-in timber library partition, east-wall seating, and SE desktop desk.
      (3) North-wing layout: <strong>Bedroom 3 (3.60 × 3.37 m)</strong> sits in the west private wing (Bed 1 → Baths 1 &amp; 2 → Bed 2 → Bed 3 → Bath 3 &amp; Laundry), while Dining opens via a ceiling curtain into the <strong>North-East U-shaped Open Kitchen (3.15 × 3.05 m / 103.4 sq.ft)</strong> connected openly to Laundry/Store and D6 rear yard door.`
      : `<strong>Architectural Notes (Plan 1):</strong>
      (1) This <strong>3-bedroom plan features a spacious West Kitchen (3.60 × 3.37 m / 130.6 sq.ft) and quiet North-East Bedroom 3 (3.15 × 3.05 m / 103.4 sq.ft)</strong>, plus 3 attached bathrooms (33.9 sq.ft each), sunken under-stair guest WC, and laundry/storage room. Roughly <strong>52% of the 5.735-cent site</strong> stays open.
      (2) The compact <strong>rear-start stair</strong> begins halfway at y = 6.05 m, climbs 4 steps north, turns right across rectangular landing steps, and rises south directly over the <strong>sunken under-stair common WC (−0.32 m)</strong>. The living room includes the built-in timber library partition, east-wall seating, and SE desktop desk.
      (3) North-wing layout: Dining connects openly west via <strong>D_KITCH</strong> to the <strong>West Kitchen</strong> (opening north via D8 to Laundry/Store &amp; D6 rear door) and connects north via <strong>D5</strong> to <strong>Bedroom 3</strong>, which enters <strong>Ensuite Bath 3</strong> west via D4.`;
  }
}

function renderAll() {
  syncPlanChrome2D();
  renderFloorPlanSVG();
  renderSitePlanSVG();
  renderTables();
  updateSel2DLabel();
  attach2DDragHandlers();
}

document.querySelectorAll('.plan-pill[data-plan]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextPlanId = btn.dataset.plan;
    if (!nextPlanId || nextPlanId === currentPlanId) return;
    currentPlanId = setActivePlanId(nextPlanId);
    activePlan = getPlanSpec(currentPlanId);
    layoutState = loadLayoutState(currentPlanId);
    state.selectedFurnitureId = null;
    renderAll();
  });
});

const btnShare2D = document.getElementById('btn-share-2d');
if (btnShare2D) {
  btnShare2D.addEventListener('click', async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Our Dream Home 2D Plan & Measurements', url });
        return;
      } catch (err) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      const orig = btnShare2D.textContent;
      btnShare2D.textContent = '✓ Link Copied';
      setTimeout(() => (btnShare2D.textContent = orig), 1800);
    } catch (err) {
      window.prompt('Copy this link to share:', url);
    }
  });
}

// Controls
const btnEdit2d = document.getElementById('btn-edit-2d');
const editToolbar2d = document.getElementById('edit-toolbar-2d');
btnEdit2d.addEventListener('click', () => {
  state.editMode = !state.editMode;
  btnEdit2d.classList.toggle('edit-on', state.editMode);
  btnEdit2d.textContent = state.editMode ? '✓ Editing ON (Drag Layout & Openings)' : 'Edit & Move Items';
  editToolbar2d.classList.toggle('hidden', !state.editMode);
  if (!state.editMode) state.selectedFurnitureId = null;
  renderAll();
});

document.getElementById('btn-2d-rot').addEventListener('click', () => {
  const item = layoutState.furniture.find((f) => f.id === state.selectedFurnitureId);
  if (!item) return;
  item.rotDeg = ((item.rotDeg || 0) + 90) % 360;
  saveLayoutState(layoutState, currentPlanId);
  renderAll();
});

document.getElementById('btn-2d-flip')?.addEventListener('click', () => {
  const item = layoutState.furniture.find((f) => f.id === state.selectedFurnitureId);
  if (!item) return;
  item.flipX = !item.flipX;
  saveLayoutState(layoutState, currentPlanId);
  renderAll();
});

document.getElementById('btn-2d-del').addEventListener('click', () => {
  if (!state.selectedFurnitureId) return;
  layoutState.furniture = layoutState.furniture.filter((f) => f.id !== state.selectedFurnitureId);
  state.selectedFurnitureId = null;
  saveLayoutState(layoutState, currentPlanId);
  renderAll();
});

document.getElementById('btn-2d-reset').addEventListener('click', () => {
  layoutState = resetLayoutState(currentPlanId);
  state.selectedFurnitureId = null;
  renderAll();
});

const unitSelect2D = document.getElementById('unit-select');
unitSelect2D.value = state.unitMode;
unitSelect2D.addEventListener('change', (e) => {
  state.unitMode = e.target.value;
  localStorage.setItem(UNIT_MODE_STORAGE_KEY, state.unitMode);
  renderAll();
});

const mirrorChk = document.getElementById('mirror-2d');
mirrorChk.checked = state.mirrorX;
mirrorChk.addEventListener('change', (e) => {
  state.mirrorX = e.target.checked;
  localStorage.setItem('homeplan_mirrorX', state.mirrorX ? '1' : '0');
  renderAll();
});

document.getElementById('btn-print').addEventListener('click', () => window.print());

document.getElementById('btn-download-svg').addEventListener('click', () => {
  const svgEl = document.getElementById('floorplan-svg');
  const blob = new Blob([svgEl.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `dream-home-${currentPlanId}-2d-floor-plan.svg`;
  a.click();
  URL.revokeObjectURL(url);
});

renderAll();
