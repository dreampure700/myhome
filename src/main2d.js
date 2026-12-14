import {
  PLOT, HOUSE, PORCH, SPIRAL_STAIR,
  PLAN3_ARCHITECTURE, PLAN3_COMMON_BATH_RECT, getArchitectureDefaults,
  getPlotHalfWidthAtY, loadLayoutState, saveLayoutState, resetLayoutState,
  computeAreaStats, fmtFeetInches, getActivePlanId, setActivePlanId, getPlanSpec,
} from './planData.js';
import {
  PLAN3_SPIRAL_STAIR, PLAN3_UPPER_FLOOR, getPlan3StairOpening,
  getPlan3UpperFloorLayout, getStructuralGrid,
} from './structureData.js';
import { buildElectricalLayout } from './electricalData.js';
import { WALL_THICKNESS_IN, WALL_THICKNESS_M } from './wallGeometry.js';
import { initPWA } from './pwa.js';

initPWA('btn-install-2d');

let currentPlanId = getActivePlanId();
setActivePlanId(currentPlanId);
let activePlan = getPlanSpec(currentPlanId);
let layoutState = loadLayoutState(currentPlanId);

function archDelta(id) {
  const def = getArchitectureDefaults(currentPlanId)[id];
  const pos = layoutState.architecture?.[id] || def;
  return { x: pos.hx - def.hx, y: pos.hy - def.hy };
}

function activeSpiralStair() {
  const d = archDelta('stair');
  const spec = currentPlanId === 'plan3' ? PLAN3_SPIRAL_STAIR : SPIRAL_STAIR;
  return { ...spec, hx: spec.hx + d.x, hy: spec.hy + d.y };
}

function stairEditBounds() {
  const spec = currentPlanId === 'plan3' ? PLAN3_SPIRAL_STAIR : SPIRAL_STAIR;
  const def = getArchitectureDefaults(currentPlanId).stair;
  const dx = spec.hx - def.hx;
  const dy = spec.hy - def.hy;
  return { x0: dx - spec.radiusM, x1: dx + spec.radiusM, y0: dy - spec.radiusM, y1: dy + spec.radiusM };
}

function architectureEditLimits(id) {
  if (currentPlanId === 'plan3') {
    return id === 'stair'
      ? { minX: 1.55, maxX: 2.35, minY: 7.90, maxY: 8.10 }
      : { minX: 2.85, maxX: 2.90, minY: 11.775, maxY: 11.775 };
  }
  return id === 'stair'
    ? { minX: 2.35, maxX: 2.35, minY: currentPlanId === 'plan1' || currentPlanId === 'plan2' ? 6.35 : 6.45, maxY: currentPlanId === 'plan1' || currentPlanId === 'plan2' ? 6.50 : 6.65 }
    : { minX: 2.90, maxX: 2.90, minY: 5.425, maxY: 5.60 };
}

function commonBathBaseRect() {
  return currentPlanId === 'plan3'
    ? PLAN3_COMMON_BATH_RECT
    : { x0: 2.35, x1: 3.45, y0: 4.80, y1: 6.05 };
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
  drawingMode: 'ground', // 'ground' | 'upper' | 'structure' | 'electrical'
  electricalFloor: 'ground', // 'ground' | 'upper' for Plan 3
};
let currentElectricalPoints = [];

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

function createDrawingSvg() {
  const host = document.getElementById('floorplan-host');
  host.innerHTML = '';
  const vbX = -320, vbY = -890, vbW = 640, vbH = 1090;
  const svg = el('svg', { id: 'floorplan-svg', viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`, xmlns: NS }, host);
  const defs = el('defs', {}, svg);
  const pat = el('pattern', { id: 'grid2d', width: S, height: S, patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: `M ${S} 0 L 0 0 0 ${S}`, fill: 'none', stroke: '#eef2f6', 'stroke-width': 1 }, pat);
  el('rect', { x: vbX, y: vbY, width: vbW, height: vbH, fill: 'url(#grid2d)' }, svg);
  return svg;
}

function renderPlan3UpperFloorSVG() {
  const svg = createDrawingSvg();
  const plan = PLAN3_UPPER_FLOOR;
  const stairDelta = archDelta('stair');
  const upperLayout = getPlan3UpperFloorLayout(stairDelta.x, stairDelta.y);
  plan.rooms.forEach((room) => {
    const floorRects = room.id === 'upper_landing'
      ? upperLayout.landingRects
      : room.id === 'upper_north_landing'
      ? [upperLayout.northLanding]
      : (room.floorRects || [{ x0: room.x0, x1: room.x1, y0: room.y0, y1: room.y1 }]);
    floorRects.forEach((floorRect) => {
      const r = rectFromHouse(floorRect.x0, floorRect.x1, floorRect.y0, floorRect.y1);
      el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: room.color, opacity: 0.76, stroke: '#94a3b8', 'stroke-width': 0.8 }, svg);
    });
    const labelX = tx(room.labelHx ?? (room.id === 'upper_north_landing' ? (upperLayout.northLanding.x0 + upperLayout.northLanding.x1) / 2 : (room.x0 + room.x1) / 2));
    const labelY = ty(room.id === 'upper_north_landing' ? (upperLayout.northLanding.y0 + upperLayout.northLanding.y1) / 2 : (room.labelHy ?? (room.y0 + room.y1) / 2));
    textEl(room.name, { x: labelX, y: labelY - 3, 'font-size': room.id.startsWith('upper_bath') ? 7.2 : 8.5, 'font-weight': 800, fill: '#334155', 'text-anchor': 'middle' }, svg);
    if (room.areaM2) {
      const roomAreaM2 = room.id === 'upper_landing' ? upperLayout.landingAreaM2
        : room.id === 'upper_north_landing' ? (upperLayout.northLanding.x1 - upperLayout.northLanding.x0) * (upperLayout.northLanding.y1 - upperLayout.northLanding.y0)
          : room.areaM2;
      const roomLengthM = room.id === 'upper_north_landing' ? upperLayout.northLanding.y1 - upperLayout.northLanding.y0 : room.y1 - room.y0;
      const areaLabel = room.id === 'upper_landing'
        ? `${roomAreaM2.toFixed(2)} m² around Ø ${(PLAN3_SPIRAL_STAIR.radiusM * 2).toFixed(2)} m stair`
        : `${room.x1 - room.x0 > 0 ? (room.x1 - room.x0).toFixed(2) : ''} × ${roomLengthM.toFixed(2)} m • ${roomAreaM2.toFixed(2)} m²`;
      textEl(areaLabel, { x: labelX, y: labelY + 10, 'font-size': 6.4, 'font-weight': 600, fill: '#475569', 'text-anchor': 'middle' }, svg);
    }
  });
  plan.walls.forEach((wall) => {
    const r = rectFromHouse(wall.x0, wall.x1, wall.y0, wall.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: wall.exterior ? '#334155' : '#64748b', stroke: '#334155', 'stroke-width': 0.65 }, svg);
  });
  plan.doors.forEach((door) => {
    if (door.orientation === 'H') {
      const r = rectFromHouse(door.x0, door.x1, door.y - 0.065, door.y + 0.065);
      el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#ffffff', stroke: '#92400e', 'stroke-width': 1.1 }, svg);
    } else {
      const r = rectFromHouse(door.x - 0.08, door.x + 0.08, door.y0, door.y1);
      el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#ffffff', stroke: '#92400e', 'stroke-width': 1.1 }, svg);
    }
    textEl(door.id, { x: door.orientation === 'H' ? tx((door.x0 + door.x1) / 2) : tx(door.x) + 8, y: door.orientation === 'H' ? ty(door.y) + 12 : ty((door.y0 + door.y1) / 2), 'font-size': 6.2, 'font-weight': 700, fill: '#92400e', 'text-anchor': 'middle' }, svg);
  });
  plan.windows.forEach((win) => {
    const r = win.orientation === 'H'
      ? rectFromHouse(win.x0, win.x1, win.y - 0.08, win.y + 0.08)
      : rectFromHouse(win.x - 0.08, win.x + 0.08, win.y0, win.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 1.2 }, svg);
    textEl(win.id, { x: win.orientation === 'H' ? r.x + r.w / 2 : r.x - 8, y: win.orientation === 'H' ? r.y - 5 : r.y + r.h / 2, 'font-size': 6.2, 'font-weight': 700, fill: '#0369a1', 'text-anchor': 'middle' }, svg);
  });
  plan.beds.forEach((bed) => {
    const r = rectFromHouse(bed.x0, bed.x1, bed.y0, bed.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: 3, fill: '#d6b58d', stroke: '#7c5b3e', 'stroke-width': 1.1 }, svg);
    const pillow = rectFromHouse(bed.x0 + 0.12, bed.x1 - 0.12, bed.y0 + 0.12, bed.y0 + 0.50);
    el('rect', { x: pillow.x, y: pillow.y, width: pillow.w, height: pillow.h, rx: 3, fill: '#fffdf7', stroke: '#94a3b8', 'stroke-width': 0.7 }, svg);
    textEl('QUEEN 2.05 × 1.62 m', { x: r.x + r.w / 2, y: r.y + r.h / 2 + 3, 'font-size': 6.3, 'font-weight': 700, fill: '#5b4635', 'text-anchor': 'middle' }, svg);
  });
  plan.fixtures.forEach((fixture) => {
    const r = rectFromHouse(fixture.x0, fixture.x1, fixture.y0, fixture.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, rx: fixture.type === 'wc' ? 8 : 2, fill: '#f8fafc', stroke: '#64748b', 'stroke-width': 0.9 }, svg);
    if (fixture.type === 'sink') el('ellipse', { cx: r.x + r.w / 2, cy: r.y + r.h / 2, rx: r.w * 0.25, ry: r.h * 0.28, fill: '#dbeafe', stroke: '#64748b', 'stroke-width': 0.6 }, svg);
  });
  const openingBounds = getPlan3StairOpening(stairDelta.x, stairDelta.y);
  const opening = rectFromHouse(openingBounds.x0, openingBounds.x1, openingBounds.y0, openingBounds.y1);
  el('rect', { x: opening.x, y: opening.y, width: opening.w, height: opening.h, fill: '#fff7ed', stroke: '#ea580c', 'stroke-width': 1.5, 'stroke-dasharray': '6,3' }, svg);
  const spiral = activeSpiralStair();
  const stairCx = tx(spiral.hx), stairCy = ty(spiral.hy), stairR = spiral.radiusM * S;
  el('circle', { cx: stairCx, cy: stairCy, r: stairR, fill: '#eee7dc', stroke: '#475569', 'stroke-width': 1.1 }, svg);
  const stairInnerR = spiral.innerRadiusM || 0.13;
  for (let i = 0; i < spiral.treadCount; i++) {
    const angle = Math.PI + (i * Math.PI * 2) / spiral.treadCount;
    el('line', {
      x1: tx(spiral.hx + stairInnerR * Math.cos(angle)), y1: ty(spiral.hy + stairInnerR * Math.sin(angle)),
      x2: tx(spiral.hx + spiral.radiusM * Math.cos(angle)), y2: ty(spiral.hy + spiral.radiusM * Math.sin(angle)),
      stroke: '#64748b', 'stroke-width': 0.8,
    }, svg);
  }
  el('circle', { cx: stairCx, cy: stairCy, r: stairInnerR * S, fill: '#8b5e3c', stroke: '#475569', 'stroke-width': 1 }, svg);
  textEl(`Ø ${(spiral.radiusM * 2).toFixed(2)} m SPIRAL`, { x: stairCx, y: stairCy + 4, 'font-size': 7.2, 'font-weight': 800, fill: '#ffffff', 'text-anchor': 'middle' }, svg);
  textEl(currentPlanId === 'plan3' ? 'FIRST-FLOOR STAIR OPENING' : 'TERRACE STAIR OPENING', { x: opening.x + opening.w / 2, y: opening.y + opening.h + 12, 'font-size': 7, 'font-weight': 800, fill: '#c2410c', 'text-anchor': 'middle' }, svg);
  const stack = rectFromHouse(plan.wetStack.x0, plan.wetStack.x1, plan.wetStack.y0, plan.wetStack.y1);
  el('rect', { x: stack.x, y: stack.y, width: stack.w, height: stack.h, fill: '#fef3c7', stroke: '#b45309', 'stroke-width': 1 }, svg);
  textEl('SVP', { x: stack.x + stack.w / 2, y: stack.y + stack.h / 2 + 2, 'font-size': 6, 'font-weight': 800, fill: '#92400e', 'text-anchor': 'middle' }, svg);
  const vent = rectFromHouse(plan.bath2Vent.x0, plan.bath2Vent.x1, plan.bath2Vent.y0, plan.bath2Vent.y1);
  el('rect', { x: vent.x, y: vent.y, width: vent.w, height: vent.h, fill: '#cffafe', stroke: '#0e7490', 'stroke-width': 1, 'stroke-dasharray': '3,2' }, svg);
  textEl('DUCT', { x: vent.x + vent.w / 2, y: vent.y + vent.h / 2 + 2, 'font-size': 5.8, 'font-weight': 800, fill: '#0e7490', 'text-anchor': 'middle' }, svg);
  drawDimLine(svg, tx(-3.65), ty(0), tx(3.65), ty(0), fmtLen(7.30), 14, false);
  drawDimLine(svg, tx(-3.85), ty(0), tx(-3.85), ty(12.60), fmtLen(12.60), -13, true);
  textEl('PLAN 3 · FIRST FLOOR • 3 ENSUITE BEDROOMS OVER KITCHEN WING + OPEN HALL', { x: 0, y: -845, 'font-size': 11, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, svg);
  textEl('All bedrooms align over the west kitchen wing; the stair ends at this first-floor landing, with no upper stair flight.', { x: 0, y: 186, 'font-size': 7.6, 'font-weight': 700, fill: '#475569', 'text-anchor': 'middle' }, svg);
}

function renderStructuralPlanSVG() {
  const svg = createDrawingSvg();
  const length = activePlan.houseLengthM || HOUSE.lengthM;
  const grid = getStructuralGrid(currentPlanId, length, archDelta('stair'));
  const op = grid.stairOpening;
  const outer = rectFromHouse(-3.65, 3.65, 0, length);
  el('rect', { x: outer.x, y: outer.y, width: outer.w, height: outer.h, fill: '#f8fafc', stroke: '#334155', 'stroke-width': 2 }, svg);
  grid.xAxes.forEach((axis) => {
    el('line', { x1: tx(axis.x), y1: ty(0), x2: tx(axis.x), y2: ty(length), stroke: '#2563eb', 'stroke-width': 2.2, opacity: 0.82 }, svg);
    textEl(axis.label, { x: tx(axis.x), y: ty(length) - 13, 'font-size': 9, 'font-weight': 800, fill: '#1d4ed8', 'text-anchor': 'middle' }, svg);
  });
  grid.yAxes.forEach((axis) => {
    const insideOpening = axis.y > op.y0 && axis.y < op.y1;
    if (insideOpening) {
      el('line', { x1: tx(-3.65), y1: ty(axis.y), x2: tx(op.x0), y2: ty(axis.y), stroke: '#2563eb', 'stroke-width': 2.2, opacity: 0.82 }, svg);
      el('line', { x1: tx(op.x1), y1: ty(axis.y), x2: tx(3.65), y2: ty(axis.y), stroke: '#2563eb', 'stroke-width': 2.2, opacity: 0.82 }, svg);
      el('line', { x1: tx(op.x0), y1: ty(axis.y), x2: tx(op.x1), y2: ty(axis.y), stroke: '#2563eb', 'stroke-width': 1.2, 'stroke-dasharray': '4,4', opacity: 0.55 }, svg);
    } else {
      el('line', { x1: tx(-3.65), y1: ty(axis.y), x2: tx(3.65), y2: ty(axis.y), stroke: '#2563eb', 'stroke-width': 2.2, opacity: 0.82 }, svg);
    }
    textEl(axis.label, { x: tx(-3.65) - 15, y: ty(axis.y) + 3, 'font-size': 8, 'font-weight': 800, fill: '#1d4ed8', 'text-anchor': 'middle' }, svg);
  });
  let colNumber = 1;
  grid.xAxes.forEach((xAxis) => grid.yAxes.forEach((yAxis) => {
    const cx = tx(xAxis.x), cy = ty(yAxis.y);
    el('circle', { cx, cy, r: 7, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 1.5 }, svg);
    textEl(`C${String(colNumber++).padStart(2, '0')}`, { x: cx + 9, y: cy - 7, 'font-size': 5.8, 'font-weight': 800, fill: '#0f172a' }, svg);
  }));
  const r = rectFromHouse(op.x0, op.x1, op.y0, op.y1);
  el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: '#fff7ed', stroke: '#ea580c', 'stroke-width': 2.3, 'stroke-dasharray': '7,3' }, svg);
  textEl(currentPlanId === 'plan3' ? 'FIRST-FLOOR OPENING • TRIM BEAMS' : 'STAIR OPENING • TRIM BEAMS', { x: r.x + r.w / 2, y: r.y + r.h / 2, 'font-size': 7.5, 'font-weight': 800, fill: '#c2410c', 'text-anchor': 'middle' }, svg);
  textEl('STRUCTURAL GRID • COLUMN NODES + CONTINUOUS BEAM LINES', { x: 0, y: -845, 'font-size': 10, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, svg);
  drawDimLine(svg, tx(-3.65), ty(-0.25), tx(3.65), ty(-0.25), fmtLen(7.30), 14, false);
  drawDimLine(svg, tx(-3.92), ty(0), tx(-3.92), ty(length), fmtLen(length), -13, true);
  const legend = currentPlanId === 'plan3'
    ? 'Plan 3 stair rises from ground to first floor only; the first-floor opening has trim beams and the roof above stays solid.'
    : 'Plan 1/2 grid indicates the ground-floor frame and terrace-level beam lines.';
  textEl(legend, { x: 0, y: 164, 'font-size': 7.4, 'font-weight': 700, fill: '#334155', 'text-anchor': 'middle' }, svg);
  textEl('PRELIMINARY GRID ONLY • Sections, reinforcement, footing sizes and soil capacity require a licensed structural engineer.', { x: 0, y: 183, 'font-size': 7.1, 'font-weight': 700, fill: '#9a3412', 'text-anchor': 'middle' }, svg);
}

function renderElectricalPlanSVG() {
  const upperMode = currentPlanId === 'plan3' && state.electricalFloor === 'upper';
  let rooms;
  if (upperMode) {
    const upperLayout = getPlan3UpperFloorLayout(archDelta('stair').x, archDelta('stair').y);
    rooms = PLAN3_UPPER_FLOOR.rooms.map((room) => {
      const geometry = room.id === 'upper_landing' ? upperLayout.landing
        : room.id === 'upper_north_landing' ? upperLayout.northLanding : room;
      return { ...room, ...geometry };
    });
  } else {
    rooms = activePlan.rooms.map((room) => {
      const shift = room.id === 'common_bath' ? archDelta('commonBath') : { x: 0, y: 0 };
      return { ...room, x0: room.x0 + shift.x, x1: room.x1 + shift.x, y0: room.y0 + shift.y, y1: room.y1 + shift.y };
    });
  }

  const electrical = buildElectricalLayout({
    planId: currentPlanId,
    floor: upperMode ? 'upper' : 'ground',
    rooms,
    furniture: layoutState.furniture,
    electricalPointPositions: layoutState.electricalPoints,
  });
  currentElectricalPoints = electrical.points;
  const svg = createDrawingSvg();
  const houseLength = upperMode ? PLAN3_UPPER_FLOOR.lengthM : (activePlan.houseLengthM || HOUSE.lengthM);

  rooms.forEach((room) => {
    const r = rectFromHouse(room.x0, room.x1, room.y0, room.y1);
    el('rect', { x: r.x, y: r.y, width: r.w, height: r.h, fill: room.color || '#f8fafc', 'fill-opacity': 0.16, stroke: '#94a3b8', 'stroke-width': 0.9 }, svg);
    const short = (room.shortName || room.name || '').replace(/\s*\([^)]*\)/g, '').toUpperCase();
    if (r.w > 62 && r.h > 42 && short) {
      const cx = tx((room.x0 + room.x1) / 2);
      const labelY = ty(room.y1 - 0.20);
      textEl(short, { x: cx, y: labelY, 'font-size': 6.0, 'font-weight': 800, fill: '#64748b', 'text-anchor': 'middle', 'paint-order': 'stroke', stroke: '#ffffff', 'stroke-width': 2.5 }, svg);
    }
  });

  const outer = rectFromHouse(-3.65, 3.65, 0, houseLength);
  el('rect', { x: outer.x, y: outer.y, width: outer.w, height: outer.h, fill: 'none', stroke: '#475569', 'stroke-width': 1.6 }, svg);

  const drawRoute = (points, color, width = 1.5, dash = '5,4', opacity = 0.42) => {
    const d = points.map((p, i) => `${i ? 'L' : 'M'} ${tx(p.hx)} ${ty(p.hy)}`).join(' ');
    el('path', { d, fill: 'none', stroke: color, 'stroke-width': width, 'stroke-dasharray': dash, 'stroke-linejoin': 'round', 'stroke-linecap': 'round', opacity, 'vector-effect': 'non-scaling-stroke' }, svg);
  };

  if (upperMode) {
    const riser = electrical.points.find((point) => point.type === 'riser');
    if (riser) drawRoute([riser, { hx: riser.hx, hy: electrical.panel.hy }, electrical.panel], '#334155', 2.2, '3,3', 0.72);
  } else {
    const meter = electrical.points.find((point) => point.type === 'meter');
    if (meter) drawRoute([meter, electrical.panel], '#0f172a', 2.4, 'none', 0.78);
  }

  electrical.circuitInfo.forEach((circuit) => {
    const terminals = electrical.points.filter((point) => point.circuit === circuit.id && !['panel', 'meter', 'earth', 'riser'].includes(point.type));
    if (!terminals.length) return;
    const top = Math.max(electrical.panel.hy + 0.25, Math.min(houseLength - 0.25, electrical.maxY - 0.25));
    drawRoute([electrical.panel, { hx: circuit.busX, hy: electrical.panel.hy }, { hx: circuit.busX, hy: top }], circuit.color, 1.25, '4,4', 0.38);
    terminals.forEach((terminal) => {
      drawRoute([{ hx: circuit.busX, hy: terminal.hy }, terminal], circuit.color, 0.95, '3,4', 0.30);
    });
  });

  if (upperMode) {
    const opening = getPlan3StairOpening(archDelta('stair').x, archDelta('stair').y);
    const openingRect = rectFromHouse(opening.x0, opening.x1, opening.y0, opening.y1);
    el('rect', { x: openingRect.x, y: openingRect.y, width: openingRect.w, height: openingRect.h, fill: '#fff7ed', 'fill-opacity': 0.25, stroke: '#ea580c', 'stroke-width': 1.4, 'stroke-dasharray': '5,3' }, svg);
    textEl('OPEN TO GROUND FLOOR', { x: openingRect.x + openingRect.w / 2, y: openingRect.y + openingRect.h / 2, 'font-size': 6.0, 'font-weight': 800, fill: '#c2410c', 'text-anchor': 'middle' }, svg);
  }

  electrical.points.forEach((point) => {
    const x = tx(point.hx), y = ty(point.hy);
    const group = el('g', {
      transform: `translate(${x} ${y})`, class: 'electrical-symbol', 'data-electric-id': point.id,
      role: 'img', 'aria-label': `${point.label}: ${point.room}`, style: state.editMode ? 'cursor:move' : '',
    }, svg);
    const title = el('title', {}, group);
    title.textContent = `${point.room} · ${point.detail} · Circuit ${point.circuit}`;
    const circuitColor = electrical.circuitInfo.find((circuit) => circuit.id === point.circuit)?.color || '#0f172a';

    if (point.type === 'meter') {
      el('circle', { cx: 0, cy: 0, r: 11, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 1.5 }, group);
      textEl(point.label, { x: 0, y: 3, 'font-size': 8, 'font-weight': 900, fill: '#ffffff', 'text-anchor': 'middle' }, group);
    } else if (point.type === 'panel') {
      el('rect', { x: -12, y: -15, width: 24, height: 30, rx: 3, fill: '#0f172a', stroke: '#ffffff', 'stroke-width': 1.6 }, group);
      el('line', { x1: -7, y1: -6, x2: 7, y2: -6, stroke: '#f8fafc', 'stroke-width': 1 }, group);
      el('line', { x1: -7, y1: 0, x2: 7, y2: 0, stroke: '#f8fafc', 'stroke-width': 1 }, group);
      el('line', { x1: -7, y1: 6, x2: 7, y2: 6, stroke: '#f8fafc', 'stroke-width': 1 }, group);
      textEl(point.label, { x: 0, y: 24, 'font-size': 6.3, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
    } else if (point.type === 'earth') {
      el('line', { x1: 0, y1: -9, x2: 0, y2: 2, stroke: '#15803d', 'stroke-width': 1.8 }, group);
      el('line', { x1: -8, y1: 2, x2: 8, y2: 2, stroke: '#15803d', 'stroke-width': 1.8 }, group);
      el('line', { x1: -5, y1: 6, x2: 5, y2: 6, stroke: '#15803d', 'stroke-width': 1.6 }, group);
      el('line', { x1: -2, y1: 10, x2: 2, y2: 10, stroke: '#15803d', 'stroke-width': 1.4 }, group);
    } else if (point.type === 'riser') {
      el('circle', { cx: 0, cy: 0, r: 10, fill: '#ffffff', stroke: '#334155', 'stroke-width': 1.6 }, group);
      el('path', { d: 'M 0 6 L 0 -5 M -4 -1 L 0 -5 L 4 -1', fill: 'none', stroke: '#334155', 'stroke-width': 1.6 }, group);
      textEl(point.label, { x: 13, y: 3, 'font-size': 6, 'font-weight': 800, fill: '#334155' }, group);
    } else if (point.type === 'switch') {
      el('rect', { x: -9, y: -7, width: 18, height: 14, rx: 3, fill: '#fffbeb', stroke: circuitColor, 'stroke-width': 1.7 }, group);
      textEl(point.label, { x: 0, y: 2.2, 'font-size': point.label.length > 1 ? 6.2 : 7, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
    } else if (point.type === 'lightFan' || point.type === 'light' || point.type === 'exhaust') {
      el('circle', { cx: 0, cy: 0, r: point.type === 'lightFan' ? 11 : 9, fill: '#ffffff', stroke: circuitColor, 'stroke-width': 1.8 }, group);
      if (point.type === 'lightFan') {
        el('line', { x1: -6, y1: 0, x2: 6, y2: 0, stroke: circuitColor, 'stroke-width': 1.1 }, group);
        el('line', { x1: 0, y1: -6, x2: 0, y2: 6, stroke: circuitColor, 'stroke-width': 1.1 }, group);
        textEl(point.label, { x: 0, y: 2, 'font-size': 5.8, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
      } else if (point.type === 'exhaust') {
        el('path', { d: 'M -4 -4 L 4 4 M 4 -4 L -4 4', stroke: circuitColor, 'stroke-width': 1.2 }, group);
        textEl(point.label, { x: 0, y: 16, 'font-size': 6, 'font-weight': 800, fill: '#0f172a', 'text-anchor': 'middle' }, group);
      } else {
        el('line', { x1: -5, y1: 0, x2: 5, y2: 0, stroke: circuitColor, 'stroke-width': 1.1 }, group);
        el('line', { x1: 0, y1: -5, x2: 0, y2: 5, stroke: circuitColor, 'stroke-width': 1.1 }, group);
        textEl(point.label, { x: 0, y: 2, 'font-size': 6.5, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
      }
    } else if (point.type === 'data') {
      el('rect', { x: -10, y: -8, width: 20, height: 16, rx: 2, fill: '#ecfeff', stroke: circuitColor, 'stroke-width': 1.7 }, group);
      textEl(point.label, { x: 0, y: 2, 'font-size': 5.8, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
    } else {
      const isDedicated = point.type === 'dedicated';
      el(isDedicated ? 'path' : 'circle', isDedicated
        ? { d: 'M 0 -11 L 10 -5.5 L 10 5.5 L 0 11 L -10 5.5 L -10 -5.5 Z', fill: '#ffffff', stroke: circuitColor, 'stroke-width': 1.8 }
        : { cx: 0, cy: 0, r: 9, fill: '#ffffff', stroke: circuitColor, 'stroke-width': 1.8 }, group);
      textEl(point.label, { x: 0, y: 2, 'font-size': point.label.length > 3 ? 5.8 : 6.8, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, group);
    }
  });

  const floorLabel = upperMode ? 'FIRST-FLOOR' : 'GROUND-FLOOR';
  textEl(`${currentPlanId.toUpperCase()} · ${floorLabel} ELECTRICAL PLAN`, { x: 0, y: -845, 'font-size': 11, 'font-weight': 900, fill: '#0f172a', 'text-anchor': 'middle' }, svg);
  textEl(upperMode
    ? 'Sub-DB at landing · protected riser from ground-floor main DB · three bedrooms with attached-bath electrical points'
    : 'Supply meter → main isolator / RCCB-RCD → labeled MCB board → lighting, socket and dedicated-appliance circuits',
  { x: 0, y: 184, 'font-size': 7.2, 'font-weight': 700, fill: '#475569', 'text-anchor': 'middle' }, svg);
}

const PLAN3_DRAINAGE = {
  septicTank: { x0: -2.55, x1: -0.15, y0: 13.70, y1: 14.95 },
  greywaterUnit: { x0: 0.55, x1: 1.85, y0: 13.15, y1: 14.45 },
  dispersalReserve: { x0: -0.10, x1: 2.45, y0: 15.25, y1: 16.55 },
  greaseTrap: { hx: -3.05, hy: 12.90 },
};

function drawPlan3DrainageOverlay(svg, toX = tx, toY = ty, siteOffsets = null) {
  const black = '#8b2d1d';
  const grey = '#087e8b';
  const conditional = '#a16207';
  const cbDelta = archDelta('commonBath');
  const siteMode = Boolean(siteOffsets);
  const point = (hx, hy) => ({ x: toX(hx), y: toY(hy) });
  const defs = el('defs', {}, svg);
  const soilArrow = el('marker', { id: siteMode ? 'site-soil-arrow' : 'soil-arrow', markerWidth: 7, markerHeight: 7, refX: 6, refY: 3.5, orient: 'auto', markerUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 0 0 L 7 3.5 L 0 7 z', fill: black }, soilArrow);
  const greyArrow = el('marker', { id: siteMode ? 'site-grey-arrow' : 'grey-arrow', markerWidth: 7, markerHeight: 7, refX: 6, refY: 3.5, orient: 'auto', markerUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 0 0 L 7 3.5 L 0 7 z', fill: grey }, greyArrow);

  const route = (coords, color, width, dash, arrowId) => {
    const d = coords.map((p, i) => {
      const q = point(p.hx, p.hy);
      return `${i ? 'L' : 'M'} ${q.x} ${q.y}`;
    }).join(' ');
    el('path', {
      d, fill: 'none', stroke: color, 'stroke-width': width,
      'stroke-dasharray': dash || 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
      'marker-end': `url(#${arrowId})`, opacity: siteMode ? 0.9 : 0.88,
      'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none',
    }, svg);
  };
  const tag = (hx, hy, label, color = '#0f172a', fontSize = siteMode ? 5.4 : 6.2) => {
    const p = point(hx, hy);
    textEl(label, {
      x: p.x, y: p.y, 'font-size': fontSize, 'font-weight': 900, fill: color,
      'text-anchor': 'middle', 'paint-order': 'stroke', stroke: '#ffffff', 'stroke-width': siteMode ? 2.1 : 2.6,
      'stroke-linejoin': 'round', 'pointer-events': 'none',
    }, svg);
  };
  const accessChamber = (hx, hy, label) => {
    const p = point(hx, hy);
    el('circle', { cx: p.x, cy: p.y, r: siteMode ? 3.3 : 4.2, fill: '#fff7ed', stroke: black, 'stroke-width': 1.5, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
    el('line', { x1: p.x - 2.2, y1: p.y - 2.2, x2: p.x + 2.2, y2: p.y + 2.2, stroke: black, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
    el('line', { x1: p.x - 2.2, y1: p.y + 2.2, x2: p.x + 2.2, y2: p.y - 2.2, stroke: black, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
    tag(hx + 0.30, hy + 0.15, label, black, siteMode ? 4.6 : 5.3);
  };
  const serviceBox = (rect, title, subtitle, stroke, fill, fontSize = siteMode ? 5.0 : 5.8) => {
    const a = point(rect.x0, rect.y0), b = point(rect.x1, rect.y1);
    const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
    const w = Math.abs(b.x - a.x), h = Math.abs(b.y - a.y);
    el('rect', { x, y, width: w, height: h, rx: 2, fill, stroke, 'stroke-width': 1.8, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
    const midX = (a.x + b.x) / 2, midY = (a.y + b.y) / 2;
    textEl(title, { x: midX, y: midY - 2, 'font-size': fontSize, 'font-weight': 900, fill: stroke, 'text-anchor': 'middle', 'paint-order': 'stroke', stroke: '#ffffff', 'stroke-width': 2.1, 'pointer-events': 'none' }, svg);
    textEl(subtitle, { x: midX, y: midY + 5, 'font-size': fontSize - 0.8, 'font-weight': 800, fill: '#334155', 'text-anchor': 'middle', 'paint-order': 'stroke', stroke: '#ffffff', 'stroke-width': 1.8, 'pointer-events': 'none' }, svg);
  };

  const tank = PLAN3_DRAINAGE.septicTank;
  const greyUnit = PLAN3_DRAINAGE.greywaterUnit;
  const reserve = PLAN3_DRAINAGE.dispersalReserve;
  const mainX = -3.86;

  // Separate soil branches from all three ground-level WCs and upper-floor ensuite stacks.
  route([{ hx: -2.58, hy: 4.55 }, { hx: mainX, hy: 4.55 }], black, 1.45, '', siteMode ? 'site-soil-arrow' : 'soil-arrow');
  route([{ hx: -0.72, hy: 4.55 }, { hx: mainX, hy: 4.55 }], black, 1.45, '', siteMode ? 'site-soil-arrow' : 'soil-arrow');
  route([
    { hx: PLAN3_ARCHITECTURE.commonBath.hx + cbDelta.x, hy: PLAN3_ARCHITECTURE.commonBath.hy + cbDelta.y + 0.14 },
    { hx: PLAN3_ARCHITECTURE.commonBath.hx + cbDelta.x, hy: 11.48 + cbDelta.y },
    { hx: mainX, hy: 11.48 + cbDelta.y },
  ], black, 1.45, '', siteMode ? 'site-soil-arrow' : 'soil-arrow');
  route([{ hx: 1.18, hy: 11.48 }, { hx: mainX, hy: 11.48 }], black, 1.45, '', siteMode ? 'site-soil-arrow' : 'soil-arrow');
  route([{ hx: mainX, hy: 4.55 }, { hx: mainX, hy: 13.98 }, { hx: tank.x0, hy: 14.30 }], black, 2.0, '', siteMode ? 'site-soil-arrow' : 'soil-arrow');

  // Serviceable inspection chambers at the outside bends and long-run intervals.
  accessChamber(mainX, 6.90, 'IC-1');
  accessChamber(mainX, 10.15, 'IC-2');
  accessChamber(mainX, 13.05, 'IC-3');
  tag(-3.28, 4.27, 'GROUND WCs + UPPER SOIL STACKS · DN100', black, siteMode ? 4.7 : 5.6);
  tag(mainX - 0.20, 8.55, 'DN100 SOIL MAIN', black, siteMode ? 4.8 : 5.5);

  // Shower/basin water stays separate; the kitchen branch receives a grease trap first.
  route([{ hx: -2.58, hy: 4.90 }, { hx: -4.05, hy: 4.90 }], grey, 1.3, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: -0.72, hy: 4.90 }, { hx: -4.05, hy: 4.90 }], grey, 1.3, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: 1.18, hy: 11.78 }, { hx: -4.05, hy: 11.78 }], grey, 1.3, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: -4.05, hy: 4.90 }, { hx: -4.05, hy: 13.28 }, { hx: greyUnit.x0, hy: 13.80 }], grey, 1.7, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: -2.90, hy: 11.98 }, { hx: -2.90, hy: 12.55 }, { hx: PLAN3_DRAINAGE.greaseTrap.hx, hy: PLAN3_DRAINAGE.greaseTrap.hy }], grey, 1.3, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: PLAN3_DRAINAGE.greaseTrap.hx, hy: PLAN3_DRAINAGE.greaseTrap.hy }, { hx: -2.90, hy: 13.20 }, { hx: 0.25, hy: 13.20 }, { hx: greyUnit.x0, hy: 13.80 }], grey, 1.7, '5,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  route([{ hx: (greyUnit.x0 + greyUnit.x1) / 2, hy: greyUnit.y1 }, { hx: (greyUnit.x0 + greyUnit.x1) / 2, hy: reserve.y0 }], grey, 1.5, '2,3', siteMode ? 'site-grey-arrow' : 'grey-arrow');
  tag(-4.18, 9.10, 'GREYWATER · DN75/100', grey, siteMode ? 4.5 : 5.2);

  // Conditionally permitted effluent absorption area: retain only after soil and well checks.
  const pA = point(reserve.x0, reserve.y0), pB = point(reserve.x1, reserve.y1);
  const reserveX = Math.min(pA.x, pB.x), reserveY = Math.min(pA.y, pB.y);
  const reserveW = Math.abs(pB.x - pA.x), reserveH = Math.abs(pB.y - pA.y);
  el('rect', { x: reserveX, y: reserveY, width: reserveW, height: reserveH, rx: 3, fill: '#fef3c7', 'fill-opacity': 0.32, stroke: conditional, 'stroke-width': 1.6, 'stroke-dasharray': '6,4', 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
  for (let i = 1; i <= 3; i++) {
    const hy = reserve.y0 + (reserve.y1 - reserve.y0) * i / 4;
    const p0 = point(reserve.x0 + 0.15, hy), p1 = point(reserve.x1 - 0.15, hy);
    el('line', { x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y, stroke: conditional, 'stroke-width': 1, 'stroke-dasharray': '3,4', 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
  }
  tag((reserve.x0 + reserve.x1) / 2, (reserve.y0 + reserve.y1) / 2, 'CONDITIONAL SOIL-DISPERSAL ZONE', conditional, siteMode ? 4.8 : 5.4);
  tag((reserve.x0 + reserve.x1) / 2, (reserve.y0 + reserve.y1) / 2 + 0.28, 'only if percolation + well clearances pass', conditional, siteMode ? 4.2 : 4.8);

  serviceBox(tank, '2-CHAMBER SEPTIC TANK', 'SCHEMATIC 2.4 × 1.25 m FOOTPRINT', black, '#fff7ed');
  const tankA = point(tank.x0 + (tank.x1 - tank.x0) / 2, tank.y0 + 0.04);
  const tankB = point(tank.x0 + (tank.x1 - tank.x0) / 2, tank.y1 - 0.04);
  el('line', { x1: tankA.x, y1: tankA.y, x2: tankB.x, y2: tankB.y, stroke: black, 'stroke-width': 1.1, 'stroke-dasharray': '3,2', 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
  [tank.x0 + 0.52, tank.x1 - 0.52].forEach((hx) => {
    const p = point(hx, (tank.y0 + tank.y1) / 2);
    el('circle', { cx: p.x, cy: p.y, r: siteMode ? 2.3 : 3.2, fill: '#ffffff', stroke: black, 'stroke-width': 1.2, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
  });
  serviceBox(greyUnit, 'GREYWATER FILTER / REUSE', 'KITCHEN GREASE TRAP → FILTER', grey, '#ecfeff');
  const grease = point(PLAN3_DRAINAGE.greaseTrap.hx, PLAN3_DRAINAGE.greaseTrap.hy);
  el('rect', { x: grease.x - (siteMode ? 4 : 5), y: grease.y - (siteMode ? 4 : 5), width: siteMode ? 8 : 10, height: siteMode ? 8 : 10, rx: 2, fill: '#ecfeff', stroke: grey, 'stroke-width': 1.5, 'vector-effect': 'non-scaling-stroke', 'pointer-events': 'none' }, svg);
  tag(PLAN3_DRAINAGE.greaseTrap.hx, PLAN3_DRAINAGE.greaseTrap.hy - 0.20, 'GT', grey, siteMode ? 4.8 : 5.7);

  if (!siteMode) {
    tag(0, -820, 'PLAN 3 · SANITARY + WASTEWATER ROUTING', '#0f172a', 10);
    tag(0, 184, 'Rainwater downpipes remain on a separate stormwater route · do not connect to foul drains or the soakage field.', '#334155', 6.0);
  }
}

function renderPlan3DrainageSVG() {
  const previousMode = state.drawingMode;
  state.drawingMode = 'ground';
  renderFloorPlanSVG();
  state.drawingMode = previousMode;
  const svg = document.getElementById('floorplan-svg');
  if (svg) drawPlan3DrainageOverlay(svg);
  return svg;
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
  if (state.drawingMode === 'structure') return renderStructuralPlanSVG();
  if (state.drawingMode === 'electrical') return renderElectricalPlanSVG();
  if (state.drawingMode === 'drainage' && currentPlanId === 'plan3') return renderPlan3DrainageSVG();
  if (state.drawingMode === 'upper' && currentPlanId === 'plan3') return renderPlan3UpperFloorSVG();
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
    (sourceRoom.floorRects || [{ x0: sourceRoom.x0, x1: sourceRoom.x1, y0: sourceRoom.y0, y1: sourceRoom.y1 }]).forEach((floorRect) => {
      const rr = rectFromHouse(floorRect.x0 + d.x, floorRect.x1 + d.x, floorRect.y0 + d.y, floorRect.y1 + d.y);
      el('rect', { x: rr.x, y: rr.y, width: rr.w, height: rr.h, fill: r.color, opacity: 0.65 }, svg);
    });
  });

  // ==================== SPIRAL STAIR + FLOOR OPENING ====================
  const stairG = el('g', { opacity: 0.82, stroke: '#475569', 'stroke-width': 1.1, fill: '#ffffff' }, svg);
  const stairD = archDelta('stair');
  const stair = activeSpiralStair();
  const wcD = archDelta('commonBath');
  const bathRect = commonBathBaseRect();
    const wcCorner = rectFromHouse(bathRect.x0 + wcD.x, bathRect.x1 + wcD.x, bathRect.y0 + wcD.y, bathRect.y1 + wcD.y);
  el('rect', { x: wcCorner.x, y: wcCorner.y, width: wcCorner.w, height: wcCorner.h, fill: '#cfe9f0', opacity: 0.85, stroke: '#0284c7', 'stroke-width': 1, 'stroke-dasharray': '4,3', 'data-arch-id': 'commonBath', style: state.editMode ? 'cursor:move' : '' }, svg);
  const wcStep = rectFromHouse(bathRect.x0 + wcD.x, bathRect.x0 + wcD.x + 0.20, bathRect.y0 + wcD.y + 0.14, bathRect.y1 + wcD.y - 0.14);
  el('rect', { x: wcStep.x, y: wcStep.y, width: wcStep.w, height: wcStep.h, fill: '#bae6fd', stroke: '#0284c7', 'stroke-width': 0.8 }, svg);
  const spiralCx = stair.hx;
  const spiralCy = stair.hy;
  {
    const radius = stair.radiusM;
    const innerRadius = stair.innerRadiusM || 0.13;
    const treads = stair.treadCount;
    const startAngle = Math.PI;
    const centerX = tx(spiralCx), centerY = ty(spiralCy);
    el('circle', { cx: centerX, cy: centerY, r: radius * S, fill: '#eee7dc', stroke: '#475569', 'stroke-width': 1.1 }, stairG);
    const stairPoint = (r, angle) => ({ x: tx(spiralCx + r * Math.cos(angle)), y: ty(spiralCy + r * Math.sin(angle)) });
    for (let i = 0; i < treads; i++) {
      const a0 = startAngle + i * Math.PI * 2 / treads;
      const a1 = startAngle + (i + 1) * Math.PI * 2 / treads;
      const o0 = stairPoint(radius, a0), o1 = stairPoint(radius, a1);
      const i1 = stairPoint(innerRadius, a1), i0 = stairPoint(innerRadius, a0);
      const path = `M ${o0.x} ${o0.y} A ${radius * S} ${radius * S} 0 0 1 ${o1.x} ${o1.y} L ${i1.x} ${i1.y} A ${innerRadius * S} ${innerRadius * S} 0 0 0 ${i0.x} ${i0.y} Z`;
      el('path', { d: path, fill: i % 2 ? '#f8fafc' : '#f1f5f9', stroke: '#64748b', 'stroke-width': 0.8 }, stairG);
    }
    el('circle', { cx: centerX, cy: centerY, r: innerRadius * S, fill: '#8b5e3c', stroke: '#475569', 'stroke-width': 1 }, stairG);
    textEl('↑', { x: centerX, y: centerY + 3, 'font-size': 10, 'font-weight': 800, fill: '#ffffff', 'text-anchor': 'middle' }, stairG);
    textEl(`Ø ${fmtLenShort(radius * 2)}`, { x: centerX, y: centerY + radius * S + 13, 'font-size': 7, 'font-weight': 700, fill: '#334155', 'text-anchor': 'middle' }, stairG);
  }
  stairG.setAttribute('data-arch-id', 'stair');
  stairG.setAttribute('style', state.editMode ? 'cursor:move' : '');
  const walkRoute = rectFromHouse(0.30, 1.25, 4.80, 8.05);
  el('rect', { x: walkRoute.x, y: walkRoute.y, width: walkRoute.w, height: walkRoute.h, fill: '#bfdbfe', opacity: 0.22, stroke: '#2563eb', 'stroke-width': 1, 'stroke-dasharray': '5,3' }, svg);
  const walkCX = walkRoute.x + walkRoute.w / 2, walkCY = walkRoute.y + walkRoute.h / 2;
  textEl('0.95 m CLEAR WALKWAY', { x: walkCX, y: walkCY, transform: `rotate(-90 ${walkCX} ${walkCY})`, 'font-size': 8, 'font-weight': 800, fill: '#1d4ed8', 'text-anchor': 'middle' }, svg);
  // Dashed slab opening: Plan 3 arrives here at first floor; Plans 1/2 continue to the terrace.
  const opening = currentPlanId === 'plan3'
    ? getPlan3StairOpening(stairD.x, stairD.y)
    : { x0: spiralCx - stair.openingHalfM, x1: spiralCx + stair.openingHalfM, y0: spiralCy - stair.openingHalfM, y1: spiralCy + stair.openingHalfM };
  const toR = rectFromHouse(opening.x0, opening.x1, opening.y0, opening.y1);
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
      case 'kitchen_hob': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, hw, -hd, hd, '#cbd5e1', 1);
        lBox(-hw + 0.04, hw - 0.04, -hd + 0.04, hd - 0.04, '#e2e8f0', 0);
        const hobX = Math.max(-hw + 0.25, Math.min(hw - 0.25, item.hobOffsetX || 0));
        const hobY = Math.max(-hd + 0.23, Math.min(hd - 0.23, item.hobOffsetY || 0));
        lBox(hobX - 0.23, hobX + 0.23, hobY - 0.22, hobY + 0.22, '#334155', 2);
        [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dy) => {
          el('circle', { cx: (hobX + dx) * sX * S, cy: -(hobY + dy) * S, r: 0.065 * S, fill: '#111827', stroke: '#94a3b8', 'stroke-width': 0.7 }, g);
        }));
        if (item.hoodSide === 'west') lBox(-hw + 0.02, -hw + 0.06, hobY - 0.28, hobY + 0.28, '#64748b', 0);
        else if (item.hoodSide === 'south') lBox(hobX - 0.28, hobX + 0.28, -hd + 0.02, -hd + 0.06, '#64748b', 0);
        if (item.hoodSide === 'west') lBox(hw - 0.06, hw - 0.02, -hd + 0.10, hd - 0.10, '#b9c4d2', 0);
        else lBox(-hw + 0.10, hw - 0.10, hd - 0.06, hd - 0.02, '#b9c4d2', 0);
        break;
      }
      case 'kitchen_sink': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, hw, -hd, hd, '#cbd5e1', 1);
        lBox(-hw + 0.04, hw - 0.04, -hd + 0.04, hd - 0.04, '#e2e8f0', 0);
        const sinkX = Math.max(-hw + 0.23, Math.min(hw - 0.23, item.sinkOffsetX || 0));
        const sinkY = Math.max(-hd + 0.20, Math.min(hd - 0.20, item.sinkOffsetY || 0));
        lBox(sinkX - 0.22, sinkX + 0.22, sinkY - 0.19, sinkY + 0.19, '#64748b', 5);
        lBox(sinkX - 0.17, sinkX + 0.17, sinkY - 0.14, sinkY + 0.14, '#cbd5e1', 5);
        el('circle', { cx: (sinkX + 0.16) * sX * S, cy: -(sinkY - 0.11) * S, r: 0.045 * S, fill: '#0f766e', stroke: strokeCol, 'stroke-width': 0.6 }, g);
        if (item.wallSide === 'east') lBox(-hw + 0.02, -hw + 0.06, -hd + 0.10, hd - 0.10, '#b9c4d2', 0);
        else lBox(hw - 0.06, hw - 0.02, -hd + 0.10, hd - 0.10, '#b9c4d2', 0);
        break;
      }
      case 'kitchen_prep': {
        const hw = item.w / 2, hd = item.d / 2;
        lBox(-hw, hw, -hd, hd, '#cbd5e1', 1);
        lBox(-hw + 0.04, hw - 0.04, -hd + 0.04, hd - 0.04, '#e2e8f0', 0);
        const boardW = Math.min(0.90, Math.max(0.25, item.w - 0.10));
        const boardH = Math.min(0.44, Math.max(0.20, item.d - 0.10));
        const boardX = Math.max(-hw + boardW / 2 + 0.04, Math.min(hw - boardW / 2 - 0.04, item.boardOffsetX || 0));
        const boardY = Math.max(-hd + boardH / 2 + 0.04, Math.min(hd - boardH / 2 - 0.04, item.boardOffsetY || 0));
        lBox(boardX - boardW / 2, boardX + boardW / 2, boardY - boardH / 2, boardY + boardH / 2, '#b88656', 3);
        [[-0.27, -0.08, '#16a34a'], [-0.09, 0.02, '#dc2626'], [0.12, 0.08, '#eab308']].forEach(([x, y, fill]) => {
          el('circle', { cx: (boardX + x) * sX * S, cy: -(boardY + y) * S, r: 0.045 * S, fill }, g);
        });
        if (item.wallSide === 'north') lBox(-hw + 0.10, hw - 0.10, -hd + 0.02, -hd + 0.06, '#b9c4d2', 0);
        break;
      }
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

  // Work-triangle access points follow the four independently editable kitchen pieces.
  const kitchenById = Object.fromEntries(layoutState.furniture.map((item) => [item.id, item]));
  function kitchenPoint(item, localX, localY) {
    const mirror = rotSign * (item.flipX ? -1 : 1);
    const angle = (item.rotDeg || 0) * rotSign * Math.PI / 180;
    const dx = localX * mirror;
    return {
      hx: item.hx + dx * Math.cos(angle) + localY * Math.sin(angle),
      hy: item.hy - dx * Math.sin(angle) + localY * Math.cos(angle),
    };
  }
  const hobItem = kitchenById.f_kitchen_hob;
  const sinkItem = kitchenById.f_kitchen_sink;
  const fridgeItem = kitchenById.f_fridge;
  if (hobItem && sinkItem && fridgeItem) {
    const isPlan2 = currentPlanId === 'plan2';
    const kitchenTriangle = [
      { ...kitchenPoint(fridgeItem, isPlan2 ? 0 : -fridgeItem.w / 2, isPlan2 ? fridgeItem.d / 2 : 0), label: 'ഫ്രിഡ്ജ്' },
      { ...kitchenPoint(hobItem, hobItem.hoodSide === 'west' ? hobItem.w / 2 : (hobItem.hobOffsetX || 0), hobItem.hoodSide === 'west' ? (hobItem.hobOffsetY || 0) : hobItem.d / 2), label: 'ഹോബ്' },
      { ...kitchenPoint(sinkItem, isPlan2 ? -sinkItem.w / 2 : sinkItem.w / 2, sinkItem.sinkOffsetY || 0), label: 'സിങ്ക്' },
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
    kitchenTriangle.forEach((a, i) => {
      const b = kitchenTriangle[(i + 1) % kitchenTriangle.length];
      const distance = Math.hypot(a.hx - b.hx, a.hy - b.hy);
      textEl(fmtLenShort(distance), { x: tx((a.hx + b.hx) / 2), y: ty((a.hy + b.hy) / 2), 'font-size': 7, 'font-weight': 700, fill: '#166534' }, svg);
    });
  }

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
    const plan3StairLabel = currentPlanId === 'plan3' && r.id === 'staircase';
    const cx = r.id === 'staircase' ? tx((plan3StairLabel ? 0.82 : 2.35) + sd.x) : tx((r.x0 + r.x1) / 2 + rd.x);
    const cy = r.id === 'staircase' ? ty((plan3StairLabel ? 6.60 : 7.58) + sd.y) : ty((r.y0 + r.y1) / 2 + rd.y);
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
  const houseLen = stats.houseLengthM || HOUSE.lengthM;
  const xMin = Math.min(tx(-3.65), tx(3.65));
  const xMax = Math.max(tx(-3.65), tx(3.65));
  const yTop = ty(houseLen);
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

  // Private-wing room lengths
  const privateSpans = currentPlanId === 'plan3'
    ? [
        [0.20, 3.5667],
        [3.6667, 5.4667],
        [5.5667, 8.9334],
        [9.0334, 12.40],
      ]
    : [
        [0.20, 3.5667],
        [3.6667, 5.4667],
        [5.5667, 8.9334],
        [9.0334, 12.40],
        [12.50, 14.30],
      ];
  privateSpans.forEach(([a, b]) => {
    drawDimLine(svg, privateX, ty(a), privateX, ty(b), fmtLenShort(b - a), state.mirrorX ? 12 : -7, true);
  });
  drawDimLine(svg, privateOverallX, yBotMain, privateOverallX, yTop, `MAIN LENGTH: ${fmtLen(houseLen)}`, state.mirrorX ? 13 : -9, true);

  // Public wing zone lengths
  const publicSpans = currentPlanId === 'plan3'
    ? [
        [-1.60, 0.00],
        [0.20, 4.80],
        [4.80, 8.05],
        [8.05, 12.40],
      ]
    : [
        [-1.60, 0.00],
        [0.20, 4.80],
        [4.80, 8.05],
        [8.05, 11.25],
        [11.25, 14.30],
      ];
  publicSpans.forEach(([a, b]) => {
    drawDimLine(svg, publicX, ty(a), publicX, ty(b), fmtLenShort(b - a), state.mirrorX ? -7 : 12, true);
  });
  drawDimLine(svg, publicOverallX, yBotPorch, publicOverallX, yTop, `TOTAL W/ PORCH: ${fmtLen(houseLen + HOUSE.porchDepthM)}`, state.mirrorX ? -9 : 13, true);
  if (state.editMode) {
    const sd = archDelta('stair');
    const activeStair = activeSpiralStair();
    const sr = rectFromHouse(activeStair.hx - activeStair.radiusM, activeStair.hx + activeStair.radiusM, activeStair.hy - activeStair.radiusM, activeStair.hy + activeStair.radiusM);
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

  const houseLen = stats.houseLengthM || HOUSE.lengthM;
  const hxOff = layoutState.housePlacement.xOffsetM;
  const hyOff = layoutState.housePlacement.yOffsetM;
  const frontYardM = Math.max(0, hyOff - HOUSE.porchDepthM);
  const rearYardM = Math.max(0, PLOT.depthM - (hyOff + houseLen));
  const halfWFront = getPlotHalfWidthAtY(hyOff);
  const halfWRear = getPlotHalfWidthAtY(hyOff + houseLen);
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
  const hx = sx(-3.65 + hxOff), hy = sy(hyOff + houseLen);
  const hw = HOUSE.widthM * K, hh = houseLen * K;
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

  textEl('PROPOSED HOUSE', { x: sx(hxOff), y: sy(hyOff + houseLen * 0.52 + 0.8), 'font-size': 11, 'font-weight': 800, fill: '#1e3a8a', 'text-anchor': 'middle' }, houseSiteG);
  textEl(`${HOUSE.widthM.toFixed(2)} m × ${houseLen.toFixed(2)} m`, { x: sx(hxOff), y: sy(hyOff + houseLen * 0.52 - 0.1), 'font-size': 9.5, 'font-weight': 700, fill: '#1e40af', 'text-anchor': 'middle' }, houseSiteG);
  textEl(`Uses ${stats.usedPct}% of Plot`, { x: sx(hxOff), y: sy(hyOff + houseLen * 0.52 - 1.0), 'font-size': 9.5, 'font-weight': 700, fill: '#1e40af', 'text-anchor': 'middle' }, houseSiteG);

  // Setback Arrows
  const frontSetbackX = (state.mirrorX ? 2.1 : -2.1) * K + sx(hxOff) * 0.5;
  el('line', { x1: frontSetbackX, y1: sy(0), x2: frontSetbackX, y2: sy(frontYardM), stroke: '#0f172a', 'stroke-width': 1.3, 'stroke-dasharray': '3,2' }, svg);
  el('line', { x1: frontSetbackX - 5, y1: sy(0), x2: frontSetbackX + 5, y2: sy(0), stroke: '#0f172a', 'stroke-width': 1.3 }, svg);
  el('line', { x1: frontSetbackX - 5, y1: sy(frontYardM), x2: frontSetbackX + 5, y2: sy(frontYardM), stroke: '#0f172a', 'stroke-width': 1.3 }, svg);
  textEl(`${frontYardM.toFixed(2)} m`, { x: frontSetbackX, y: sy(frontYardM * 0.56), 'font-size': 9, 'font-weight': 800, fill: '#166534', 'text-anchor': 'middle' }, svg);
  textEl('Front Lawn', { x: frontSetbackX, y: sy(frontYardM * 0.42), 'font-size': 8.5, 'font-weight': 700, fill: '#166534', 'text-anchor': 'middle' }, svg);

  // Rear North setback
  el('line', { x1: sx(hxOff), y1: sy(hyOff + houseLen), x2: sx(hxOff), y2: sy(24.55), stroke: '#0f172a', 'stroke-width': 1.3, 'stroke-dasharray': '3,2' }, svg);
  textEl(`${rearYardM.toFixed(2)} m Rear Yard (${fmtFeetInches(rearYardM)})`, { x: 0, y: sy((hyOff + houseLen + 24.55) / 2), 'font-size': 9.5, 'font-weight': 700, fill: '#166534', 'text-anchor': 'middle' }, svg);

  // Side Setbacks (West & East) rotated inside the green setback corridors
  const sWLblX = sx((-4.78 - 3.65 + hxOff) / 2), sWLblY = sy(hyOff + houseLen / 2);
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

  const sELblX = sx((3.65 + hxOff + 4.78) / 2), sELblY = sy(hyOff + houseLen / 2);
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

  if (currentPlanId === 'plan3' && state.drawingMode === 'drainage') {
    const siteX = (houseX) => sx((state.mirrorX ? -houseX : houseX) + hxOff);
    const siteY = (houseY) => sy(hyOff + houseY);
    drawPlan3DrainageOverlay(svg, siteX, siteY, { hxOff, hyOff });
  }
}

function renderTables() {
  const stats = computeAreaStats(currentPlanId);
  const upperMode = currentPlanId === 'plan3'
    && (state.drawingMode === 'upper' || (state.drawingMode === 'electrical' && state.electricalFloor === 'upper'));
  const upperLayout = upperMode ? getPlan3UpperFloorLayout(archDelta('stair').x, archDelta('stair').y) : null;
  const upperRooms = upperMode ? PLAN3_UPPER_FLOOR.rooms.map((room) => {
    const geometry = room.id === 'upper_landing' ? upperLayout.landing
      : room.id === 'upper_north_landing' ? upperLayout.northLanding : room;
    const widthM = +(geometry.x1 - geometry.x0).toFixed(2);
    const lengthM = +(geometry.y1 - geometry.y0).toFixed(2);
    const areaSqM = +(room.id === 'upper_landing' ? upperLayout.landingAreaM2
      : room.id === 'upper_north_landing' ? widthM * lengthM
        : room.areaM2 || widthM * lengthM).toFixed(2);
    return { ...room, widthM, lengthM, areaSqM, areaSqFt: +(areaSqM * 10.76391).toFixed(1) };
  }) : null;
  const roomRows = upperMode ? upperRooms : stats.roomStats;
  const carpetSqM = upperMode ? +upperRooms.reduce((sum, room) => sum + room.areaSqM, 0).toFixed(2) : stats.carpetSqM;
  const carpetSqFt = +(carpetSqM * 10.76391).toFixed(1);
  const upperGrossSqM = HOUSE.widthM * PLAN3_UPPER_FLOOR.lengthM;
  const upperOpeningSqM = (PLAN3_UPPER_FLOOR.stairOpening.x1 - PLAN3_UPPER_FLOOR.stairOpening.x0) * (PLAN3_UPPER_FLOOR.stairOpening.y1 - PLAN3_UPPER_FLOOR.stairOpening.y0);
  const upperNetSlabSqM = upperGrossSqM - upperOpeningSqM;
  const upperWallSqM = PLAN3_UPPER_FLOOR.wallAreaSqM;
  const upperNetUsableSqM = +(upperNetSlabSqM - upperWallSqM).toFixed(2);
  const upperNetUsableSqFt = +(upperNetUsableSqM * 10.76391).toFixed(1);
  const totalFloorSqM = currentPlanId === 'plan3' ? stats.totalBuiltSqM + upperNetSlabSqM : stats.totalBuiltSqM;
  const totalFloorSqFt = +(totalFloorSqM * 10.76391).toFixed(1);
  const totalWallSqM = currentPlanId === 'plan3' ? stats.wallSqM + upperWallSqM : stats.wallSqM;
  const totalWallSqFt = +(totalWallSqM * 10.76391).toFixed(1);
  const totalUsableSqM = currentPlanId === 'plan3' ? stats.netIndoorSqM + upperNetUsableSqM : stats.netIndoorSqM;
  const totalUsableSqFt = +(totalUsableSqM * 10.76391).toFixed(1);

  // KPI strip
  document.getElementById('kpi-plot').textContent = `${PLOT.areaCents} Cents`;
  document.getElementById('kpi-plot-sub').textContent = `${PLOT.areaSqFt.toLocaleString()} sq.ft (${PLOT.areaSqM} m²)`;

  document.getElementById('kpi-built').textContent = `${totalFloorSqFt.toLocaleString()} sq.ft`;
  document.getElementById('kpi-built-sub').textContent = currentPlanId === 'plan3'
    ? `${totalFloorSqM.toFixed(2)} m² gross floor area • ${stats.usedPct}% ground coverage`
    : `${stats.totalBuiltSqM} m² gross • ${stats.usedCents} Cents (${stats.usedPct}% used)`;

  document.getElementById('kpi-carpet').textContent = `${(upperMode ? upperNetUsableSqFt : totalUsableSqFt).toLocaleString()} sq.ft`;
  document.getElementById('kpi-carpet-sub').textContent = upperMode
    ? `${upperNetUsableSqM.toFixed(2)} m² · stair opening and ${WALL_THICKNESS_IN}-in walls excluded`
    : `${totalUsableSqM.toFixed(2)} m² after walls${currentPlanId === 'plan3' ? ' and stair opening' : ''} · porch shown separately`;

  document.getElementById('kpi-wall').textContent = `${(upperMode ? +(upperWallSqM * 10.76391).toFixed(1) : totalWallSqFt).toLocaleString()} sq.ft`;
  document.getElementById('kpi-wall-sub').textContent = `${WALL_THICKNESS_IN} in (${(WALL_THICKNESS_M * 100).toFixed(1)} cm) · overlaps counted once; door openings excluded`;

  document.getElementById('kpi-open').textContent = `${stats.openSqFt.toLocaleString()} sq.ft (${stats.openPct}%)`;
  document.getElementById('kpi-open-sub').textContent = `${stats.openSqM} m² • ${stats.openCents} Cents kept open`;

  // Room Schedule Table
  const tbody = document.getElementById('room-tbody');
  tbody.innerHTML = '';
  roomRows.forEach((r) => {
    const tr = document.createElement('tr');
    const share = ((r.areaSqM / carpetSqM) * 100).toFixed(1);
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

  // Wall footprint is measured from the modeled 10-inch wall rectangles; net usable excludes it.
  document.getElementById('room-tfoot').innerHTML = upperMode ? `
    <tr><td><strong>First-Floor Rooms / Hall</strong></td><td colspan="2">3 equal ensuites over kitchen wing + open stair hall</td><td class="num">${carpetSqM.toFixed(2)}</td><td class="num">${carpetSqFt.toFixed(1)}</td><td class="num">100%</td></tr>
    <tr><td>Gross upper footprint</td><td>${HOUSE.widthM.toFixed(2)} m × ${PLAN3_UPPER_FLOOR.lengthM.toFixed(2)} m</td><td>${fmtFeetInches(HOUSE.widthM)} × ${fmtFeetInches(PLAN3_UPPER_FLOOR.lengthM)}</td><td class="num">${upperGrossSqM.toFixed(2)}</td><td class="num">${(upperGrossSqM * 10.76391).toFixed(1)}</td><td class="num">—</td></tr>
    <tr><td>First-floor slab opening for stair</td><td>${(PLAN3_UPPER_FLOOR.stairOpening.x1 - PLAN3_UPPER_FLOOR.stairOpening.x0).toFixed(2)} m × ${(PLAN3_UPPER_FLOOR.stairOpening.y1 - PLAN3_UPPER_FLOOR.stairOpening.y0).toFixed(2)} m</td><td colspan="1">Ground to first floor only; roof slab stays solid · stair Ø ${(PLAN3_SPIRAL_STAIR.radiusM * 2).toFixed(2)} m</td><td class="num">−${upperOpeningSqM.toFixed(2)}</td><td class="num">−${(upperOpeningSqM * 10.76391).toFixed(1)}</td><td class="num">—</td></tr>
    <tr><td>${WALL_THICKNESS_IN}″ wall footprint area (door openings excluded)</td><td>${WALL_THICKNESS_M.toFixed(3)} m thickness</td><td>${WALL_THICKNESS_IN} in thickness</td><td class="num">${upperWallSqM.toFixed(2)}</td><td class="num">${(upperWallSqM * 10.76391).toFixed(1)}</td><td class="num">—</td></tr>
    <tr><td><strong>First-Floor Net Slab Area</strong></td><td colspan="2">Excludes stairwell opening</td><td class="num"><strong>${upperNetSlabSqM.toFixed(2)}</strong></td><td class="num"><strong>${(upperNetSlabSqM * 10.76391).toFixed(1)}</strong></td><td class="num">—</td></tr>
    <tr><td><strong>Net Usable First-Floor Area</strong></td><td colspan="2">Slab area − ${WALL_THICKNESS_IN}″ wall footprint</td><td class="num"><strong>${upperNetUsableSqM.toFixed(2)}</strong></td><td class="num"><strong>${upperNetUsableSqFt.toFixed(1)}</strong></td><td class="num">—</td></tr>
  ` : `
    <tr>
      <td><strong>Net Listed Room / Zone Area (${stats.roomStats.length} Zones)</strong></td>
      <td colspan="2">—</td>
      <td class="num">${stats.carpetSqM.toFixed(2)}</td>
      <td class="num">${stats.carpetSqFt.toFixed(1)}</td>
      <td class="num">100%</td>
    </tr>
    <tr>
      <td>${WALL_THICKNESS_IN}″ Wall Footprint Area (door openings excluded)</td>
      <td>${WALL_THICKNESS_M.toFixed(3)} m thickness</td>
      <td>${WALL_THICKNESS_IN} in thickness</td>
      <td class="num">${stats.wallSqM.toFixed(2)}</td>
      <td class="num">${stats.wallSqFt.toFixed(1)}</td>
      <td class="num">—</td>
    </tr>
    <tr>
      <td><strong>Net Usable Indoor Floor Area</strong></td>
      <td colspan="2">Main footprint − ${WALL_THICKNESS_IN}″ wall footprint</td>
      <td class="num"><strong>${stats.netIndoorSqM.toFixed(2)}</strong></td>
      <td class="num"><strong>${stats.netIndoorSqFt.toFixed(1)}</strong></td>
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
      <td><strong>TOTAL BUILT-UP FLOOR AREA</strong></td>
      <td colspan="2">${currentPlanId === 'plan3' ? 'Ground + first floor; first floor excludes stairwell opening' : `Main ${HOUSE.widthM}m × ${stats.houseLengthM || HOUSE.lengthM}m + Porch`}</td>
      <td class="num"><strong>${totalFloorSqM.toFixed(2)}</strong></td>
      <td class="num"><strong>${totalFloorSqFt.toFixed(1)}</strong></td>
      <td class="num"><strong>${stats.usedPct}% ground</strong></td>
    </tr>
  `;

  // Door & Window Schedule
  const dwBody = document.getElementById('dw-tbody');
  dwBody.innerHTML = '';
  const scheduleDoors = upperMode ? PLAN3_UPPER_FLOOR.doors : activePlan.doors;
  const scheduleWindows = upperMode ? PLAN3_UPPER_FLOOR.windows : activePlan.windows;
  scheduleDoors.forEach((d) => {
    const w = d.orientation === 'H' ? d.x1 - d.x0 : d.y1 - d.y0;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${d.id}</strong></td>
      <td>${d.doubleDoor ? 'Double Teak Main Door' : d.openArch ? 'Framed Open Archway' : 'Flush Panel Door'}</td>
      <td>${w.toFixed(2)} m × ${(d.height || 2.10).toFixed(2)} m</td>
      <td>${fmtFeetInches(w)} × ${fmtFeetInches(d.height || 2.10)}</td>
    `;
    dwBody.appendChild(tr);
  });
  scheduleWindows.forEach((w) => {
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
    let dragElectricalPoint = null;
    let dragArchitecture = null;
    let dragOpeningId = null;
    let architecturePreview = null;
    let openingPreview = null;
    let openingStartOffset = 0;
    let startPt = null;
    let origHx = 0, origHy = 0;

    floorSvg.addEventListener('pointerdown', (e) => {
      const electricalTarget = e.target.closest?.('[data-electric-id]');
      if (electricalTarget && state.drawingMode === 'electrical') {
        const id = electricalTarget.getAttribute('data-electric-id');
        dragElectricalPoint = currentElectricalPoints.find((item) => item.id === id) || null;
        if (!dragElectricalPoint) return;
        origHx = dragElectricalPoint.hx;
        origHy = dragElectricalPoint.hy;
        startPt = svgClientToCoords(floorSvg, e.clientX, e.clientY);
        floorSvg.setPointerCapture(e.pointerId);
        return;
      }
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
        const bounds = isStair ? stairEditBounds() : { x0: -0.65, x1: 0.55, y0: -0.745, y1: 0.725 };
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
      if ((!dragItem && !dragElectricalPoint && !dragArchitecture && !dragOpeningId) || !startPt) return;
      const cur = svgClientToCoords(floorSvg, e.clientX, e.clientY);
      const dxM = ((cur.x - startPt.x) / S) * sX;
      const dyM = -(cur.y - startPt.y) / S;
      if (dragElectricalPoint) {
        const length = state.electricalFloor === 'upper' && currentPlanId === 'plan3'
          ? PLAN3_UPPER_FLOOR.lengthM
          : (activePlan.houseLengthM || HOUSE.lengthM);
        dragElectricalPoint.hx = Math.round(Math.max(-3.85, Math.min(3.85, origHx + dxM)) * 100) / 100;
        dragElectricalPoint.hy = Math.round(Math.max(0.05, Math.min(length - 0.05, origHy + dyM)) * 100) / 100;
        const group = floorSvg.querySelector(`[data-electric-id="${dragElectricalPoint.id}"]`);
        group?.setAttribute('transform', `translate(${tx(dragElectricalPoint.hx)} ${ty(dragElectricalPoint.hy)})`);
        return;
      }
      if (dragArchitecture) {
        const pos = layoutState.architecture[dragArchitecture];
        const limits = architectureEditLimits(dragArchitecture);
        const step = currentPlanId === 'plan3' ? 20 : 10;
        pos.hx = Math.round(Math.max(limits.minX, Math.min(limits.maxX, origHx + dxM)) * step) / step;
        pos.hy = Math.round(Math.max(limits.minY, Math.min(limits.maxY, origHy + dyM)) * step) / step;
        if (architecturePreview) {
          const isStair = dragArchitecture === 'stair';
          const bounds = isStair ? stairEditBounds() : { x0: -0.65, x1: 0.55, y0: -0.745, y1: 0.725 };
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
      if (dragElectricalPoint) {
        layoutState.electricalPoints ||= {};
        layoutState.electricalPoints[dragElectricalPoint.id] = { hx: dragElectricalPoint.hx, hy: dragElectricalPoint.hy };
        saveLayoutState(layoutState, currentPlanId);
        dragElectricalPoint = null;
        startPt = null;
        renderFloorPlanSVG();
        attach2DDragHandlers();
        return;
      }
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
  const siteOpenBadge = document.getElementById('site-open-badge-2d');
  if (siteOpenBadge) {
    const stats = computeAreaStats(currentPlanId);
    siteOpenBadge.textContent = `${stats.openPct}% Land Kept Open (Driveway + Yards)`;
  }
  const upperButton = document.getElementById('upper-floor-view-btn');
  if (upperButton) upperButton.classList.toggle('hidden', currentPlanId !== 'plan3');
  const drainageButton = document.getElementById('drainage-view-btn');
  if (drainageButton) drainageButton.classList.toggle('hidden', currentPlanId !== 'plan3');
  const electricalFloorSwitch = document.getElementById('electrical-floor-switch');
  if (electricalFloorSwitch) electricalFloorSwitch.classList.toggle('hidden', currentPlanId !== 'plan3' || state.drawingMode !== 'electrical');
  document.querySelectorAll('[data-electrical-floor]').forEach((button) => {
    button.classList.toggle('active', button.dataset.electricalFloor === state.electricalFloor);
  });
  document.querySelectorAll('[data-drawing-mode]').forEach((button) => {
    button.classList.toggle('active', button.dataset.drawingMode === state.drawingMode);
  });
  const heading = document.getElementById('floorplan-heading-2d');
  const drawingNote = document.getElementById('drawing-note-2d');
  if (state.drawingMode === 'drainage' && currentPlanId === 'plan3') {
    if (heading) heading.textContent = 'Plan 3 · Sanitary + Wastewater Drainage';
    if (drawingNote) {
      drawingNote.classList.add('warning');
      drawingNote.innerHTML = '<strong>Legend:</strong> solid rust = toilet soil line to two-chamber septic tank · dashed teal = bath/kitchen greywater to grease trap and filter/reuse unit · IC = rodding/inspection access · dashed amber = conditional soil-dispersal reserve. Roof rainwater is separate. Tank capacity, pipe falls and the final disposal method depend on occupancy, levels, soil percolation and drinking-well clearances; confirm to IS 2470 and local authority requirements before construction.';
    }
  } else if (state.drawingMode === 'electrical') {
    const floorName = currentPlanId === 'plan3' && state.electricalFloor === 'upper' ? 'First-Floor' : 'Ground-Floor';
    if (heading) heading.textContent = `${currentPlanId.toUpperCase()} · ${floorName} Electrical Only`;
    if (drawingNote) {
      drawingNote.classList.remove('warning');
      drawingNote.innerHTML = '<strong>Legend:</strong> F/L light + fan · L light · S switch · 2W two-way switch · 6A general socket · 16A / AC / G16 / FR / WM / 20A dedicated outlets (geyser / fridge / washer / cooker) · EX exhaust · LAN data · M meter · DB distribution board. <span class="electrical-route-key">Dashed colored lines show schematic circuit routes.</span> Turn on Edit &amp; Move Items to reposition points; changes save per plan. Final loads and positions need a licensed electrician’s review against local code.';
    }
  } else if (state.drawingMode === 'structure') {
    if (heading) heading.textContent = `${currentPlanId.toUpperCase()} · Structure Only`;
    if (drawingNote) {
      drawingNote.classList.add('warning');
      drawingNote.textContent = currentPlanId === 'plan3'
        ? 'Plan 3 structural grid: the ground-to-first-floor stair opening is trimmed at the first-floor slab; the roof above is continuous.'
        : `${currentPlanId === 'plan1' ? 'Plan 1' : 'Plan 2'} structure-only grid: ground-floor columns and beams with the spiral stair opening marked.`;
    }
  } else if (state.drawingMode === 'upper' && currentPlanId === 'plan3') {
    if (heading) heading.textContent = 'Plan 3 · First Floor over Kitchen Wing (3 Bedrooms + 3 Attached Bathrooms)';
    if (drawingNote) {
      drawingNote.classList.remove('warning');
      drawingNote.textContent = 'All three equal bedrooms sit over the ground-floor kitchen wing. The compact spiral stair opens beside a clear hall that reaches each bedroom door; every bedroom has an attached bathroom.';
    }
  } else {
    if (heading) heading.textContent = 'Detailed 2D Ground Floor Plan';
    if (drawingNote) {
      drawingNote.classList.remove('warning');
      drawingNote.textContent = `Scale CAD vector • dimensions in selected unit • modeled walls ${WALL_THICKNESS_IN} in (${(WALL_THICKNESS_M * 100).toFixed(1)} cm) thick.`;
    }
  }
  const notesEl = document.getElementById('plan-notes-2d');
  if (notesEl) {
    notesEl.innerHTML = state.drawingMode === 'drainage' && currentPlanId === 'plan3'
      ? '<strong>Plan 3 drainage concept:</strong> Ground and first-floor toilet branches join a DN100 soil main and flow to the rear-yard septic tank. Shower/basin water stays separate; kitchen sink water passes through a grease trap before the greywater filter/reuse unit. A small dispersal reserve is shown only for consideration if soil percolation, seasonal groundwater depth, setbacks and well separation are suitable. Provide accessible cleanouts at bends; keep roof water out of the sanitary system. This is a route concept, not a construction-ready sizing or invert-level schedule.'
      : state.drawingMode === 'electrical'
      ? `<strong>Electrical Only (${currentPlanId.toUpperCase()}${currentPlanId === 'plan3' && state.electricalFloor === 'upper' ? ' · First Floor' : ' · Ground Floor'}):</strong> The drawing shows light / fan points, switches, general and dedicated sockets, data points where used, the incoming meter and earth point, and the main distribution board. Plan 3’s first-floor option shows a sub-board and a protected feeder riser. Dashed colored runs are schematic routes only. Final circuit separation, load schedule, cable sizes, earthing, wet-area RCD protection and device locations must be checked by a licensed electrician for the site and local code.`
      : state.drawingMode === 'structure'
      ? `<strong>Structure-only view (${currentPlanId.toUpperCase()}):</strong> Column grid lines A–C and 1–${getStructuralGrid(currentPlanId, activePlan.houseLengthM || HOUSE.lengthM).yAxes.length} align with exterior walls and the central spine. The stair opening has a perimeter trim-beam outline at the first-floor slab only; Plan 3's roof-level frame is continuous above it. Plans 1 and 2 show their ground-floor frame. This concept view does not size members, reinforcement or foundations; final structural design needs verified site, soil and loading data.`
      : state.drawingMode === 'upper' && currentPlanId === 'plan3'
      ? `<strong>Plan 3 first floor:</strong> Three matching bedrooms sit in the west wing above the ground-floor kitchen. The remaining east side is an open hall from the compact spiral-stair landing to all three bedroom doors. The stair ends at this first-floor landing; its opening is only through this floor slab, and no stair continues to the roof. Each bedroom has a private attached bathroom; Bath 1 and Bath 2 align over the ground-floor bathrooms and Bath 3 has a dedicated service riser. Room dimensions show clear internal sizes after the ${WALL_THICKNESS_IN}-inch (${(WALL_THICKNESS_M * 100).toFixed(1)} cm) walls.`
      : currentPlanId === 'plan3'
      ? `<strong>Architectural Notes (Plan 3):</strong>
      (1) This <strong>compact 2-bedroom rectangular plan (7.30 × 12.60 m)</strong> duplicates Plan 1 without Bedroom 3, Bath 3, or the Laundry room, expanding the Dining Room north to align flush with the West Kitchen for a clean rectangular footprint. Roughly <strong>58% of the 5.735-cent site</strong> stays open.
       (2) Plan 3 adds a full upper floor with <strong>three equal bedrooms above the west kitchen wing and an open east hall</strong>. The <strong>Ø ${(PLAN3_SPIRAL_STAIR.radiusM * 2).toFixed(2)} m spiral stair</strong> sits at the dining entrance corner, rises to the first-floor hall, and lines up with the <strong>${(PLAN3_SPIRAL_STAIR.openingHalfM * 2).toFixed(2)} × ${(PLAN3_SPIRAL_STAIR.openingHalfM * 2).toFixed(2)} m first-floor opening</strong>; the roof slab stays continuous. Use Structure Only to inspect the preliminary column, beam, and stair-trim grid.
      (3) The sunken common WC sits in the dining room's north-east corner and opens directly from dining. A high east-wall vent serves the WC; W2 and W4 keep the dining area bright. Dining opens west into the U-shaped kitchen without a dividing wall, and the kitchen has direct rear-yard access via <strong>D6</strong> and north window <strong>W8</strong>. Clear room dimensions are listed after wall thickness is deducted.`
      : currentPlanId === 'plan2'
      ? `<strong>Architectural Notes (Plan 2):</strong>
      (1) This <strong>3-bedroom plan keeps all bedrooms and attached bathrooms equal in clear internal size</strong>, plus the sunken corner guest WC and laundry/storage room. All room dimensions and areas are measured after the ${WALL_THICKNESS_IN}-inch wall thickness; roughly <strong>52% of the 5.735-cent site</strong> stays open.
      (2) A compact <strong>Ø 1.56 m spiral stair</strong> rises to the terrace north of the <strong>sunken corner guest WC (−0.32 m)</strong>, leaving the west <strong>0.95 m walkway</strong> clear. The living room includes the built-in timber library partition, east-wall seating, and SE desktop desk.
      (3) North-wing layout: <strong>Bedroom 3</strong> sits in the west private wing (Bed 1 → Baths 1 &amp; 2 → Bed 2 → Bed 3 → Bath 3 &amp; Laundry), while Dining opens via a ceiling curtain into the North-East U-shaped Open Kitchen, connected openly to Laundry/Store and D6 rear yard door.`
      : `<strong>Architectural Notes (Plan 1):</strong>
      (1) This <strong>3-bedroom plan includes attached bathrooms, a sunken corner guest WC, and laundry/storage</strong>. Room dimensions show clear internal sizes after the ${WALL_THICKNESS_IN}-inch wall thickness; see the room schedule for each size. Roughly <strong>52% of the 5.735-cent site</strong> stays open.
      (2) Plan 1 uses a compact <strong>Ø 1.56 m spiral stair</strong> to the terrace, keeping the west <strong>0.95 m walkway</strong> and sunken guest WC clear. The living room retains the built-in timber library, east-wall seating, and SE desktop desk.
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
    if (currentPlanId !== 'plan3') {
      if (state.drawingMode === 'upper' || state.drawingMode === 'drainage') state.drawingMode = 'ground';
      state.electricalFloor = 'ground';
    }
    state.selectedFurnitureId = null;
    renderAll();
  });
});

document.querySelectorAll('[data-drawing-mode]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (btn.dataset.drawingMode === 'upper' && currentPlanId !== 'plan3') return;
    if (btn.dataset.drawingMode === 'drainage' && currentPlanId !== 'plan3') return;
    const previousMode = state.drawingMode;
    if (btn.dataset.drawingMode === 'upper') state.electricalFloor = 'upper';
    else if (btn.dataset.drawingMode === 'ground') state.electricalFloor = 'ground';
    else if (btn.dataset.drawingMode === 'electrical' && previousMode !== 'upper' && previousMode !== 'electrical') state.electricalFloor = 'ground';
    state.drawingMode = btn.dataset.drawingMode;
    renderAll();
  });
});

document.querySelectorAll('[data-electrical-floor]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (currentPlanId !== 'plan3') return;
    state.electricalFloor = btn.dataset.electricalFloor === 'upper' ? 'upper' : 'ground';
    state.drawingMode = 'electrical';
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
  btnEdit2d.textContent = state.editMode ? '✓ Editing ON (Drag Layout, Openings & Electrical Points)' : 'Edit & Move Items';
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
