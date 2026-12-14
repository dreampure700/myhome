import {
  WALL_THICKNESS_M, normalizeWallThickness, alignOpeningsToWalls,
  alignRoomsToWalls, wallFootprintArea, doorOpeningExclusions,
} from './wallGeometry.js';
import { PLAN3_ARCHITECTURE } from './planData.js';

// Plan 3 places the compact spiral at the dining entry. Its opening is only
// through the first-floor slab; the terrace roof above stays solid.
export const PLAN3_SPIRAL_STAIR = {
  hx: PLAN3_ARCHITECTURE.stair.hx,
  hy: PLAN3_ARCHITECTURE.stair.hy,
  radiusM: 0.90,
  innerRadiusM: 0.11,
  openingHalfM: 1.05,
  treadCount: 17,
};

export function getPlan3StairOpening(dx = 0, dy = 0) {
  const half = PLAN3_SPIRAL_STAIR.openingHalfM;
  const cx = PLAN3_SPIRAL_STAIR.hx + dx;
  const cy = PLAN3_SPIRAL_STAIR.hy + dy;
  return { x0: cx - half, x1: cx + half, y0: cy - half, y1: cy + half, label: 'First-floor stair opening · trim beams' };
}

export function getPlan3UpperFloorLayout(dx = 0, dy = 0) {
  const opening = getPlan3StairOpening(dx, dy);
  const landing = { x0: 0.30, x1: 3.45, y0: 4.80, y1: Math.max(8.10, opening.y1) };
  const northLanding = { x0: 0.30, x1: 3.45, y0: landing.y1, y1: 10.50 };
  const landingRects = [
    { x0: landing.x0, x1: opening.x0, y0: landing.y0, y1: landing.y1 },
    { x0: opening.x0, x1: landing.x1, y0: landing.y0, y1: opening.y0 },
    { x0: opening.x0, x1: landing.x1, y0: opening.y1, y1: landing.y1 },
    { x0: opening.x1, x1: landing.x1, y0: opening.y0, y1: opening.y1 },
  ].filter((rect) => rect.x1 - rect.x0 > 0.01 && rect.y1 - rect.y0 > 0.01);
  const landingAreaM2 = landingRects.reduce((sum, rect) => sum + (rect.x1 - rect.x0) * (rect.y1 - rect.y0), 0);
  return { opening, landing, northLanding, landingRects, landingAreaM2 };
}

export function getPlan3UpperLandingRects(dx = 0, dy = 0) {
  return getPlan3UpperFloorLayout(dx, dy).landingRects;
}

const defaultStairOpening = getPlan3StairOpening();
const defaultUpperLayout = getPlan3UpperFloorLayout();

export const PLAN3_UPPER_FLOOR = {
  id: 'plan3-upper',
  title: 'Plan 3 · First Floor over Kitchen Wing',
  lengthM: 12.60,
  stairOpening: defaultStairOpening,
  rooms: [
    { id: 'upper_bed1', name: 'Bedroom 1', x0: -3.45, x1: 0.15, y0: 0.20, y1: 3.5667, color: '#e2ecdf', areaM2: 12.12 },
    { id: 'upper_bath1', name: 'Ensuite 1', x0: -3.45, x1: -1.70, y0: 3.6667, y1: 5.4667, color: '#d4ebf2', areaM2: 3.15 },
    { id: 'upper_bath2', name: 'Ensuite 2', x0: -1.60, x1: 0.15, y0: 3.6667, y1: 5.4667, color: '#d4ebf2', areaM2: 3.15 },
    { id: 'upper_bed2', name: 'Bedroom 2', x0: -3.45, x1: 0.15, y0: 5.5667, y1: 8.9334, color: '#e2ecdf', areaM2: 12.12 },
    { id: 'upper_bed3', name: 'Bedroom 3', x0: -3.45, x1: 0.15, y0: 9.0334, y1: 12.40, color: '#eae0f0', areaM2: 12.12 },
    { id: 'upper_bath3', name: 'Ensuite 3', x0: 0.30, x1: 2.05, y0: 10.623, y1: 12.40, color: '#d4ebf2', areaM2: 3.15 },
    { id: 'upper_lounge', name: 'Open Hall / Lounge', x0: 0.30, x1: 3.45, y0: 0.20, y1: 4.68, color: '#e5ead8', areaM2: 14.11 },
    { id: 'upper_landing', name: 'Stair Hall / Landing', ...defaultUpperLayout.landing, floorRects: defaultUpperLayout.landingRects, labelHx: 0.70, labelHy: 6.43, color: '#ebe4d6', areaM2: +defaultUpperLayout.landingAreaM2.toFixed(2) },
    { id: 'upper_north_landing', name: 'Open Hall · Bedroom Access', ...defaultUpperLayout.northLanding, color: '#e5ead8', areaM2: +(defaultUpperLayout.northLanding.x1 - defaultUpperLayout.northLanding.x0) * (defaultUpperLayout.northLanding.y1 - defaultUpperLayout.northLanding.y0) },
    { id: 'upper_linen', name: 'Open Hall / Reading Nook', x0: 2.15, x1: 3.45, y0: 10.60, y1: 12.40, color: '#efe7d6', areaM2: 2.34 },
  ],
  walls: [
    { id: 'u_ext_south', x0: -3.65, y0: 0.00, x1: 3.65, y1: 0.20, exterior: true },
    { id: 'u_ext_north', x0: -3.65, y0: 12.40, x1: 3.65, y1: 12.60, exterior: true },
    { id: 'u_ext_west', x0: -3.65, y0: 0.20, x1: -3.45, y1: 12.40, exterior: true },
    { id: 'u_ext_east', x0: 3.45, y0: 0.20, x1: 3.65, y1: 12.40, exterior: true },
    { id: 'u_spine', x0: 0.15, y0: 0.20, x1: 0.30, y1: 12.40 },
    { id: 'u_bath_row_south', x0: -3.45, y0: 3.5590, x1: 0.15, y1: 3.6590 },
    { id: 'u_bath_row_north', x0: -3.45, y0: 5.4590, x1: 0.15, y1: 5.5590 },
    { id: 'u_bath_split', x0: -1.699, y0: 3.6667, x1: -1.599, y1: 5.4667 },
    { id: 'u_bed2_north', x0: -3.45, y0: 8.9410, x1: 0.15, y1: 9.0410 },
    { id: 'u_bed3_bath_south', x0: 0.30, y0: 10.523, x1: 2.05, y1: 10.623 },
    { id: 'u_bed3_bath_east', x0: 2.05, y0: 10.60, x1: 2.15, y1: 12.40 },
  ],
  doors: [
    { id: 'U-D1', label: 'Bedroom 1', wallId: 'u_spine', orientation: 'V', x: 0.225, y0: 2.42, y1: 3.30 },
    { id: 'U-D2', label: 'Ensuite 1', wallId: 'u_bath_row_south', orientation: 'H', x0: -3.10, x1: -2.35, y: 3.6167 },
    { id: 'U-D3', label: 'Ensuite 2', wallId: 'u_bath_row_north', orientation: 'H', x0: -1.15, x1: -0.40, y: 5.5167 },
    { id: 'U-D4', label: 'Bedroom 2', wallId: 'u_spine', orientation: 'V', x: 0.225, y0: 6.12, y1: 7.00 },
    { id: 'U-D5', label: 'Bedroom 3', wallId: 'u_spine', orientation: 'V', x: 0.225, y0: 9.15, y1: 10.03 },
    { id: 'U-D6', label: 'Ensuite 3', wallId: 'u_spine', orientation: 'V', x: 0.225, y0: 10.76, y1: 11.52 },
  ],
  windows: [
    { id: 'U-W0', label: 'Family Lounge', wallId: 'u_ext_south', orientation: 'H', x0: 0.72, x1: 2.78, y: 0.10, sill: 0.85, height: 1.50 },
    { id: 'U-W1', label: 'Bed 1', wallId: 'u_ext_west', orientation: 'V', x: -3.55, y0: 0.95, y1: 2.55, sill: 0.90, height: 1.35 },
    { id: 'U-W2', label: 'Bath 1 high vent', wallId: 'u_ext_west', orientation: 'V', x: -3.55, y0: 4.00, y1: 4.75, sill: 1.45, height: 0.45 },
    { id: 'U-W3', label: 'Bed 2', wallId: 'u_ext_west', orientation: 'V', x: -3.55, y0: 6.25, y1: 7.85, sill: 0.90, height: 1.35 },
    { id: 'U-W4', label: 'Bed 3', wallId: 'u_ext_west', orientation: 'V', x: -3.55, y0: 9.65, y1: 11.25, sill: 0.90, height: 1.35 },
    { id: 'U-W5', label: 'Bath 3 high vent', wallId: 'u_ext_north', orientation: 'H', x0: 0.72, x1: 1.42, y: 12.50, sill: 1.55, height: 0.45 },
    { id: 'U-W6', label: 'Landing', wallId: 'u_ext_east', orientation: 'V', x: 3.55, y0: 8.55, y1: 9.85, sill: 1.00, height: 1.25 },
  ],
  wetStack: { x0: 1.72, x1: 2.02, y0: 11.95, y1: 12.25, label: 'Soil / vent stack' },
  bath2Vent: { x0: -0.15, x1: 0.15, y0: 4.20, y1: 4.50, label: 'Exhaust duct to roof' },
  beds: [
    { id: 'bed1', x0: -2.95, x1: -0.90, y0: 0.95, y1: 2.57 },
    { id: 'bed2', x0: -2.95, x1: -0.90, y0: 6.15, y1: 7.77 },
    { id: 'bed3', x0: -2.95, x1: -0.90, y0: 9.60, y1: 11.22 },
  ],
  fixtures: [
    { type: 'wc', x0: -3.34, x1: -2.58, y0: 4.38, y1: 4.96 },
    { type: 'sink', x0: -2.34, x1: -1.80, y0: 3.92, y1: 4.52 },
    { type: 'wc', x0: -1.49, x1: -0.73, y0: 4.38, y1: 4.96 },
    { type: 'sink', x0: -0.55, x1: -0.01, y0: 3.92, y1: 4.52 },
    { type: 'wc', x0: 0.40, x1: 1.16, y0: 11.32, y1: 11.90 },
    { type: 'sink', x0: 1.40, x1: 1.94, y0: 11.54, y1: 12.14 },
  ],
};

const upperOriginalWalls = PLAN3_UPPER_FLOOR.walls;
PLAN3_UPPER_FLOOR.walls = normalizeWallThickness(upperOriginalWalls, PLAN3_UPPER_FLOOR.lengthM);
PLAN3_UPPER_FLOOR.rooms = alignRoomsToWalls(PLAN3_UPPER_FLOOR.rooms, upperOriginalWalls, PLAN3_UPPER_FLOOR.walls);
PLAN3_UPPER_FLOOR.doors = alignOpeningsToWalls(PLAN3_UPPER_FLOOR.doors, PLAN3_UPPER_FLOOR.walls);
PLAN3_UPPER_FLOOR.windows = alignOpeningsToWalls(PLAN3_UPPER_FLOOR.windows, PLAN3_UPPER_FLOOR.walls);
PLAN3_UPPER_FLOOR.wallThicknessM = WALL_THICKNESS_M;
PLAN3_UPPER_FLOOR.wallAreaSqM = wallFootprintArea(PLAN3_UPPER_FLOOR.walls, {
  bounds: { x0: -3.65, x1: 3.65, y0: 0, y1: PLAN3_UPPER_FLOOR.lengthM },
  exclusions: [PLAN3_UPPER_FLOOR.stairOpening, ...doorOpeningExclusions(PLAN3_UPPER_FLOOR.doors)],
});

export function getStructuralGrid(planId, houseLengthM, stairDelta = { x: 0, y: 0 }) {
  const xAxes = [
    { label: 'A', x: -3.65 + WALL_THICKNESS_M / 2 },
    { label: 'B', x: 0.225 },
    { label: 'C', x: 3.65 - WALL_THICKNESS_M / 2 },
  ];
  const bathSouthCenterY = 3.6090;
  const bathNorthCenterY = 5.5090;
  const bed2NorthCenterY = 8.9910;
  const yValues = houseLengthM <= 13
    ? [WALL_THICKNESS_M / 2, bathSouthCenterY, bathNorthCenterY, bed2NorthCenterY, houseLengthM - WALL_THICKNESS_M / 2]
    : [WALL_THICKNESS_M / 2, bathSouthCenterY, bathNorthCenterY, bed2NorthCenterY, 11.20, houseLengthM - WALL_THICKNESS_M / 2];
  const yAxes = yValues.map((y, i) => ({ label: String(i + 1), y }));
  return { xAxes, yAxes, stairOpening: planId === 'plan3'
    ? getPlan3StairOpening(stairDelta.x, stairDelta.y)
    : { x0: 1.47, x1: 3.23, y0: 6.15, y1: 7.91, label: 'Spiral opening · trim beams' } };
}
