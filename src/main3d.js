import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  PLOT, HOUSE, PORCH, SPIRAL_STAIR,
  PLAN3_COMMON_BATH_RECT, getArchitectureDefaults,
  FURNITURE_CATALOG, getPlotHalfWidthAtY, loadLayoutState, saveLayoutState, resetLayoutState,
  computeAreaStats, fmtFeetInches, getActivePlanId, setActivePlanId, getPlanSpec,
} from './planData.js';
import {
  PLAN3_SPIRAL_STAIR, PLAN3_UPPER_FLOOR, getPlan3StairOpening,
  getPlan3UpperFloorLayout, getPlan3UpperLandingRects, getStructuralGrid,
} from './structureData.js';
import { initPWA } from './pwa.js';

initPWA('btn-install-app');

// World center along North-South axis so orbit sits cleanly in the middle of the plot
const PLOT_MID_Y = PLOT.depthM / 2; // 12.275 m

let currentPlanId = getActivePlanId();
setActivePlanId(currentPlanId);
let activePlan = getPlanSpec(currentPlanId);
let layoutState = loadLayoutState(currentPlanId);
const undoStack = [];
const UNIT_MODE_STORAGE_KEY = 'homeplan_unit_mode';

function getInitialUnitMode() {
  const saved = localStorage.getItem(UNIT_MODE_STORAGE_KEY);
  return ['both', 'ft', 'm'].includes(saved) ? saved : 'both';
}

function fmtLength(meters) {
  if (state.unitMode === 'm') return `${meters.toFixed(2)} m`;
  if (state.unitMode === 'ft') return fmtFeetInches(meters);
  return `${meters.toFixed(2)} m (${fmtFeetInches(meters)})`;
}

function fmtArea(sqM, sqFt) {
  const feet = Number(sqFt).toLocaleString(undefined, { maximumFractionDigits: 1 });
  if (state.unitMode === 'm') return `${sqM.toFixed(2)} m²`;
  if (state.unitMode === 'ft') return `${feet} sq.ft`;
  return `${feet} sq.ft (${sqM.toFixed(2)} m²)`;
}

function fmtSignedLength(meters) {
  return `${meters < 0 ? '−' : '+'}${fmtLength(Math.abs(meters))}`;
}

function archDelta(id) {
  const def = getArchitectureDefaults(currentPlanId)[id];
  const pos = layoutState.architecture?.[id] || def;
  return { x: pos.hx - def.hx, y: pos.hy - def.hy };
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

function activeSpiralStair() {
  const d = archDelta('stair');
  const spec = currentPlanId === 'plan3' ? PLAN3_SPIRAL_STAIR : SPIRAL_STAIR;
  return { ...spec, hx: spec.hx + d.x, hy: spec.hy + d.y };
}

function addSpiralStairFlight(parent, cx, cy, baseY, totalRise, spec) {
  const outerR = spec.radiusM;
  const innerR = spec.innerRadiusM || 0.13;
  const treadCount = spec.treadCount;
  const stepRise = (totalRise - 0.02) / treadCount;
  const startAngle = Math.PI;
  const center = houseToWorld(cx, cy);
  const stepAngle = Math.PI * 2 / treadCount;

  for (let i = 0; i < treadCount; i++) {
    const a0 = startAngle + i * stepAngle;
    const a1 = startAngle + (i + 1) * stepAngle;
    const shape = new THREE.Shape();
    shape.moveTo(innerR * Math.cos(a0), innerR * Math.sin(a0));
    shape.lineTo(outerR * Math.cos(a0), outerR * Math.sin(a0));
    shape.absarc(0, 0, outerR, a0, a1, false);
    shape.lineTo(innerR * Math.cos(a1), innerR * Math.sin(a1));
    shape.absarc(0, 0, innerR, a1, a0, true);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.085, bevelEnabled: false, curveSegments: 8 });
    geometry.rotateX(-Math.PI / 2);
    const tread = new THREE.Mesh(geometry, i % 2 ? MATS.woodMed : MATS.woodLight);
    tread.position.set(center.x, baseY + (i + 1) * stepRise - 0.085, center.z);
    tread.scale.x = state.mirrorX ? -1 : 1;
    tread.castShadow = true;
    tread.receiveShadow = true;
    parent.add(tread);
  }

  const postHeight = totalRise - 0.02;
  const centerPost = new THREE.Mesh(new THREE.CylinderGeometry(innerR * 0.85, innerR * 0.85, postHeight, 24), MATS.frame);
  centerPost.position.set(center.x, baseY + postHeight / 2, center.z);
  centerPost.castShadow = true;
  centerPost.receiveShadow = true;
  parent.add(centerPost);

  function addSpiralHandrail(radius) {
    const points = [];
    const segments = treadCount * 5;
    const startT = 0.12, endT = 0.88;
    for (let i = 0; i <= segments; i++) {
      const t = startT + (i / segments) * (endT - startT);
      const angle = startAngle + t * Math.PI * 2;
      const p = houseToWorld(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
      points.push(new THREE.Vector3(p.x, baseY + t * postHeight + 0.94, p.z));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(curve, segments, 0.022, 8, false), MATS.frame);
    rail.castShadow = true;
    parent.add(rail);
  }
  addSpiralHandrail(outerR - 0.08);
  addSpiralHandrail(innerR + 0.07);
  for (let i = 2; i < treadCount - 2; i += 2) {
    const t = (i + 1) / treadCount;
    const angle = startAngle + t * Math.PI * 2;
    const p = houseToWorld(cx + (outerR - 0.08) * Math.cos(angle), cy + (outerR - 0.08) * Math.sin(angle));
    const baluster = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.90, 0.025), MATS.frame);
    baluster.position.set(p.x, baseY + t * postHeight + 0.45, p.z);
    baluster.castShadow = true;
    parent.add(baluster);
  }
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
  const lastEnd = wallEnd - width - 0.05;
  if (lastEnd >= cursor) zones.push([cursor, lastEnd]);
  if (!zones.length) return;
  const target = base[startKey] + desiredOffset;
  const best = zones.map(([lo, hi]) => Math.max(lo, Math.min(hi, target)))
    .sort((a, b) => Math.abs(a - target) - Math.abs(b - target))[0];
  layoutState.openings ||= {};
  layoutState.openings[id] = { offsetM: +(best - base[startKey]).toFixed(2) };
}

function pushUndo() {
  undoStack.push(JSON.stringify(layoutState));
  if (undoStack.length > 30) undoStack.shift();
}

const state = {
  mirrorX: false,
  buildingView: 'all', // 'ground' | 'upper' | 'all'
  showStructure: false,
  roofMode: 'full', // 'full' (Open Terrace) | 'cutaway' (Ghost) | 'wire' | 'off'
  showYard: true,
  showFurniture: true,
  showLabels: true,
  unitMode: getInitialUnitMode(), // 'both' | 'ft' | 'm'
  lighting: 'day', // 'day' | 'sunset' | 'night'
  selectedRoomId: null,
  editMode: false,
  walkMode: false,
  snapGrid: true,
  selectedFurnitureId: null,
};

// Coordinate transform: house-local (hx, hy) -> Three.js world (x, y_up, z)
function houseToWorld(hx, hy, mirrorX = state.mirrorX) {
  const px = (mirrorX ? -hx : hx) + layoutState.housePlacement.xOffsetM;
  const py = layoutState.housePlacement.yOffsetM + hy;
  return { x: px, z: PLOT_MID_Y - py };
}

function worldToHouse(wx, wz, mirrorX = state.mirrorX) {
  const px = wx - layoutState.housePlacement.xOffsetM;
  const hx = mirrorX ? -px : px;
  const hy = (PLOT_MID_Y - wz) - layoutState.housePlacement.yOffsetM;
  return { hx, hy };
}

function plotToWorld(px, py) {
  return { x: px, z: PLOT_MID_Y - py };
}

// DOM refs
const container = document.getElementById('viewport');
const labelsLayer = document.getElementById('labels-layer');
const roomCard = document.getElementById('room-card');
const compassEl = document.getElementById('compass-needle');

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdbe8f4);
scene.fog = new THREE.FogExp2(0xdbe8f4, 0.0085);

const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 200);
camera.position.set(17.5, 16.5, 22.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2 - 0.03;
controls.minDistance = 4;
controls.maxDistance = 55;
controls.target.set(-2.2, 1.0, -0.5);

// Lights
const hemiLight = new THREE.HemisphereLight(0xf6fbff, 0x7c8b6f, 0.78);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff6e5, 1.45);
sunLight.position.set(16, 26, 14);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 70;
const d = 18;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const fillLight = new THREE.DirectionalLight(0xc9dfff, 0.35);
fillLight.position.set(-14, 12, -14);
scene.add(fillLight);

// Interior warm point lights (brightened in night mode)
const interiorLights = [];
function addInteriorLight(hx, hy, intensity = 0.45) {
  const pt = new THREE.PointLight(0xffdfb0, intensity, 9.5, 1.6);
  const w = houseToWorld(hx, hy, false);
  pt.position.set(w.x, HOUSE.plinthHeightM + 2.65, w.z);
  pt.userData = { hx, hy, baseIntensity: intensity };
  scene.add(pt);
  interiorLights.push(pt);
}
addInteriorLight(1.85, 2.6, 0.4);   // Living
addInteriorLight(1.85, 7.5, 0.4);   // Dining
addInteriorLight(1.85, 12.8, 0.35); // Kitchen
addInteriorLight(-1.65, 2.7, 0.35); // Bedroom 1
addInteriorLight(-1.65, 11.6, 0.35);// Kids Room
addInteriorLight(1.9, -0.8, 0.3);  // Porch

// Procedural Canvas Textures
function makeTileTexture(bg, line, cells = 6, jitter = 6) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);
  const step = 256 / cells;
  for (let i = 0; i < cells; i++) {
    for (let j = 0; j < cells; j++) {
      const shade = Math.floor((Math.random() - 0.5) * jitter);
      ctx.fillStyle = `rgba(${shade > 0 ? 255 : 0},${shade > 0 ? 255 : 0},${shade > 0 ? 255 : 0},${Math.abs(shade) / 255})`;
      ctx.fillRect(i * step, j * step, step, step);
    }
  }
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  for (let k = 0; k <= cells; k++) {
    ctx.beginPath(); ctx.moveTo(k * step, 0); ctx.lineTo(k * step, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, k * step); ctx.lineTo(256, k * step); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture(base = '#b88656', grain = '#946338') {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    ctx.strokeStyle = grain;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(256, y); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.03)';
    for (let s = 0; s < 14; s++) {
      ctx.fillRect(Math.random() * 256, y + Math.random() * 28, 30 + Math.random() * 60, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRoofTileTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4f5a65';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    ctx.fillStyle = y % 32 === 0 ? '#444e58' : '#586470';
    ctx.fillRect(0, y, 256, 14);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.fillRect(0, y + 14, 256, 2);
  }
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fillRect(x, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const MATS = {
  extWall: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.85 }),
  intWall: new THREE.MeshStandardMaterial({ color: 0xfaf7f0, roughness: 0.88 }),
  plinth: new THREE.MeshStandardMaterial({ color: 0x70757a, roughness: 0.92 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.65 }),
  woodMed: new THREE.MeshStandardMaterial({ color: 0x9b6b43, roughness: 0.62 }),
  woodLight: new THREE.MeshStandardMaterial({ color: 0xd2b48c, roughness: 0.7 }),
  screenWood: new THREE.MeshStandardMaterial({ color: 0x7d5333, roughness: 0.58 }),
  curtain: new THREE.MeshStandardMaterial({ color: 0xd8c8b0, roughness: 0.9, side: THREE.DoubleSide }),
  walkway: new THREE.MeshStandardMaterial({ color: 0xb9d4f3, transparent: true, opacity: 0.24, roughness: 0.85, depthWrite: false }),
  glass: new THREE.MeshPhysicalMaterial({
    color: 0x9bd2ea,
    transparent: true,
    opacity: 0.42,
    roughness: 0.08,
    metalness: 0.1,
    reflectivity: 0.9,
  }),
  frame: new THREE.MeshStandardMaterial({ color: 0x2c3238, roughness: 0.45, metalness: 0.35 }),
  granite: new THREE.MeshStandardMaterial({ color: 0x25282c, roughness: 0.25, metalness: 0.15 }),
  cabinet: new THREE.MeshStandardMaterial({ color: 0xe6dfd3, roughness: 0.55 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xcfd6dc, roughness: 0.28, metalness: 0.82 }),
  ceramic: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.18 }),
  sofaFabric: new THREE.MeshStandardMaterial({ color: 0x5c7280, roughness: 0.9 }),
  sofaCushion: new THREE.MeshStandardMaterial({ color: 0xd99b66, roughness: 0.85 }),
  bedLinen: new THREE.MeshStandardMaterial({ color: 0xeef3f7, roughness: 0.92 }),
  bedBlanket: new THREE.MeshStandardMaterial({ color: 0x486b82, roughness: 0.88 }),
  kidsBlanket1: new THREE.MeshStandardMaterial({ color: 0x628b74, roughness: 0.88 }),
  kidsBlanket2: new THREE.MeshStandardMaterial({ color: 0xc27b68, roughness: 0.88 }),
  rug: new THREE.MeshStandardMaterial({ color: 0xd8cfc2, roughness: 0.96 }),
  roofMain: new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(), roughness: 0.72, metalness: 0.08, side: THREE.DoubleSide }),
  roofCutaway: new THREE.MeshStandardMaterial({
    color: 0x52616e,
    transparent: true,
    opacity: 0.24,
    roughness: 0.5,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  roofWire: new THREE.MeshBasicMaterial({ color: 0x3b4d5e, wireframe: true, transparent: true, opacity: 0.45 }),
  fascia: new THREE.MeshStandardMaterial({ color: 0xe8e4dc, roughness: 0.6 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x7da362, roughness: 0.95 }),
  paver: new THREE.MeshStandardMaterial({ map: makeTileTexture('#b8afa4', '#948b80', 4, 14), roughness: 0.9 }),
  asphalt: new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.94 }),
  compound: new THREE.MeshStandardMaterial({ color: 0xd8d3c8, roughness: 0.88 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.25, metalness: 0.85 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xe8edf2, roughness: 0.14, metalness: 0.92 }),
  tvScreen: new THREE.MeshStandardMaterial({ color: 0x0b0f17, roughness: 0.12, metalness: 0.4 }),
  lampShade: new THREE.MeshStandardMaterial({ color: 0xfbf3e0, emissive: 0xffd28a, emissiveIntensity: 0.45, roughness: 0.7 }),
  mirror: new THREE.MeshStandardMaterial({ color: 0xd9edf7, roughness: 0.06, metalness: 0.92 }),
  pillowAccent: new THREE.MeshStandardMaterial({ color: 0xc87d55, roughness: 0.85 }),
  bookBlue: new THREE.MeshStandardMaterial({ color: 0x355c7d, roughness: 0.7 }),
  bookGreen: new THREE.MeshStandardMaterial({ color: 0x5c8374, roughness: 0.7 }),
  carBody: new THREE.MeshPhysicalMaterial({ color: 0x2c4a6b, roughness: 0.22, metalness: 0.55, clearcoat: 0.8 }),
  tire: new THREE.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.88 }),
  ridgeCap: new THREE.MeshStandardMaterial({ color: 0x38414a, roughness: 0.55 }),
};

const FLOOR_MATS = {
  tile_warm: new THREE.MeshStandardMaterial({ map: makeTileTexture('#ebe3d5', '#cfc5b4', 5, 10), roughness: 0.45 }),
  tile_slate: new THREE.MeshStandardMaterial({ map: makeTileTexture('#cfd4d8', '#adb4ba', 6, 8), roughness: 0.45 }),
  tile_bath: new THREE.MeshStandardMaterial({ map: makeTileTexture('#dce8ee', '#b6cad4', 8, 8), roughness: 0.35 }),
  wood: new THREE.MeshStandardMaterial({ map: makeWoodTexture('#a9784c', '#855832'), roughness: 0.52 }),
  wood_light: new THREE.MeshStandardMaterial({ map: makeWoodTexture('#cba173', '#a67d52'), roughness: 0.55 }),
  porch: new THREE.MeshStandardMaterial({ map: makeTileTexture('#cbbba6', '#a89782', 4, 12), roughness: 0.7 }),
};

// Groups
const siteGroup = new THREE.Group();
const houseGroup = new THREE.Group();
const upperFloorGroup = new THREE.Group();
const roofGroup = new THREE.Group();
const structureGroup = new THREE.Group();
const furnitureGroup = new THREE.Group();
scene.add(siteGroup, houseGroup, upperFloorGroup, roofGroup, structureGroup, furnitureGroup);

// Interactive floor meshes for room click selection
const clickableFloors = [];
const clickableArchitectureMeshes = [];
const clickableOpeningMeshes = [];
const labelAnchorEls = [];

// Helper to create box positioned by min/max in house-local coords
function addHouseBox(parent, hx0, hx1, hy0, hy1, yBot, yTop, mat, castShadow = true, receiveShadow = true) {
  const p0 = houseToWorld(hx0, hy0);
  const p1 = houseToWorld(hx1, hy1);
  const minX = Math.min(p0.x, p1.x);
  const maxX = Math.max(p0.x, p1.x);
  const minZ = Math.min(p0.z, p1.z);
  const maxZ = Math.max(p0.z, p1.z);
  const w = Math.max(0.01, maxX - minX);
  const d = Math.max(0.01, maxZ - minZ);
  const h = Math.max(0.01, yTop - yBot);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set((minX + maxX) / 2, (yBot + yTop) / 2, (minZ + maxZ) / 2);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = receiveShadow;
  parent.add(mesh);
  return mesh;
}

function buildPlan3UpperFloor() {
  upperFloorGroup.clear();
  if (currentPlanId !== 'plan3') return;
  const baseY = HOUSE.plinthHeightM + HOUSE.wallHeightM;
  const slabT = 0.18;
  const wallH = HOUSE.wallHeightM;
  const stairDelta = archDelta('stair');
  const upperLayout = getPlan3UpperFloorLayout(stairDelta.x, stairDelta.y);
  const op = upperLayout.opening;
  [
    [-3.65, 3.65, 0.00, op.y0],
    [-3.65, 3.65, op.y1, PLAN3_UPPER_FLOOR.lengthM],
    [-3.65, op.x0, op.y0, op.y1],
    [op.x1, 3.65, op.y0, op.y1],
  ].forEach(([x0, x1, y0, y1]) => {
    if (x1 - x0 > 0.01 && y1 - y0 > 0.01) addHouseBox(upperFloorGroup, x0, x1, y0, y1, baseY - slabT, baseY, MATS.plinth, true, true);
  });

  const floorMaterial = {
    '#e2ecdf': FLOOR_MATS.wood_light,
    '#eae0f0': FLOOR_MATS.wood_light,
    '#d4ebf2': FLOOR_MATS.tile_bath,
    '#ebe4d6': FLOOR_MATS.tile_warm,
    '#e5ead8': FLOOR_MATS.tile_warm,
    '#efe7d6': FLOOR_MATS.tile_slate,
  };
  PLAN3_UPPER_FLOOR.rooms.forEach((room) => {
    const floorRects = room.id === 'upper_landing'
      ? getPlan3UpperLandingRects(stairDelta.x, stairDelta.y)
      : room.id === 'upper_north_landing'
      ? [upperLayout.northLanding]
      : (room.floorRects || [{ x0: room.x0, x1: room.x1, y0: room.y0, y1: room.y1 }]);
    floorRects.forEach((floorRect) => {
      addHouseBox(upperFloorGroup, floorRect.x0, floorRect.x1, floorRect.y0, floorRect.y1, baseY + 0.002, baseY + 0.025, floorMaterial[room.color] || FLOOR_MATS.tile_warm, false, true);
    });
  });

  const upperOpenings = [...PLAN3_UPPER_FLOOR.doors, ...PLAN3_UPPER_FLOOR.windows];
  PLAN3_UPPER_FLOOR.walls.forEach((wall) => {
    const horizontal = (wall.x1 - wall.x0) >= (wall.y1 - wall.y0);
    const s0 = horizontal ? wall.x0 : wall.y0;
    const s1 = horizontal ? wall.x1 : wall.y1;
    const openings = upperOpenings.filter((opening) => opening.wallId === wall.id)
      .map((opening) => ({ opening, start: horizontal ? opening.x0 : opening.y0, end: horizontal ? opening.x1 : opening.y1 }))
      .sort((a, b) => a.start - b.start);
    const emit = (a, b, bottom = baseY, top = baseY + wallH) => {
      if (b - a < 0.01 || top - bottom < 0.01) return;
      if (horizontal) addHouseBox(upperFloorGroup, a, b, wall.y0, wall.y1, bottom, top, wall.exterior ? MATS.extWall : MATS.intWall);
      else addHouseBox(upperFloorGroup, wall.x0, wall.x1, a, b, bottom, top, wall.exterior ? MATS.extWall : MATS.intWall);
    };
    let cursor = s0;
    openings.forEach(({ opening, start, end }) => {
      emit(cursor, start);
      if (opening.sill !== undefined) {
        emit(start, end, baseY, baseY + opening.sill);
        emit(start, end, baseY + opening.sill + opening.height, baseY + wallH);
        if (horizontal) addHouseBox(upperFloorGroup, start, end, wall.y0 + 0.035, wall.y1 - 0.035, baseY + opening.sill + 0.08, baseY + opening.sill + opening.height - 0.08, MATS.glass, false, false);
        else addHouseBox(upperFloorGroup, wall.x0 + 0.035, wall.x1 - 0.035, start, end, baseY + opening.sill + 0.08, baseY + opening.sill + opening.height - 0.08, MATS.glass, false, false);
      } else {
        emit(start, end, baseY + 2.10, baseY + wallH);
      }
      cursor = Math.max(cursor, end);
    });
    emit(cursor, s1);
  });

  PLAN3_UPPER_FLOOR.beds.forEach((bed) => {
    addHouseBox(upperFloorGroup, bed.x0 - 0.04, bed.x1 + 0.04, bed.y0 - 0.04, bed.y1 + 0.04, baseY + 0.03, baseY + 0.14, MATS.woodMed, true, false);
    addHouseBox(upperFloorGroup, bed.x0, bed.x1, bed.y0, bed.y1, baseY + 0.14, baseY + 0.30, new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.8 }), false, true);
    addHouseBox(upperFloorGroup, bed.x0 + 0.12, bed.x1 - 0.12, bed.y0 + 0.12, bed.y0 + 0.50, baseY + 0.30, baseY + 0.36, new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.9 }), false, false);
  });
  PLAN3_UPPER_FLOOR.fixtures.forEach((fixture) => {
    const porcelain = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28 });
    addHouseBox(upperFloorGroup, fixture.x0, fixture.x1, fixture.y0, fixture.y1, baseY + 0.03, baseY + 0.27, porcelain, false, true);
  });

  // Mark the vertical plumbing and mechanical vent routes at the wet rooms.
  const stack = PLAN3_UPPER_FLOOR.wetStack;
  const stackWorld = houseToWorld((stack.x0 + stack.x1) / 2, (stack.y0 + stack.y1) / 2);
  const pipeH = wallH * 2 + HOUSE.plinthHeightM;
  const soilPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, pipeH, 12), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.65 }));
  soilPipe.position.set(stackWorld.x, pipeH / 2 + 0.05, stackWorld.z);
  upperFloorGroup.add(soilPipe);
  const duct = PLAN3_UPPER_FLOOR.bath2Vent;
  const ductWorld = houseToWorld((duct.x0 + duct.x1) / 2, (duct.y0 + duct.y1) / 2);
  const ductH = wallH + 0.55;
  const ventPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, ductH, 10), new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.7 }));
  ventPipe.position.set(ductWorld.x, baseY + ductH / 2, ductWorld.z);
  upperFloorGroup.add(ventPipe);

  // Guard the compact stair opening; leave a west-side exit into the open hall.
  const guardBase = baseY + 0.025, guardTop = baseY + 1.02;
  const openingExitHalf = 0.48;
  const openingExitY0 = PLAN3_SPIRAL_STAIR.hy + stairDelta.y - openingExitHalf;
  const openingExitY1 = PLAN3_SPIRAL_STAIR.hy + stairDelta.y + openingExitHalf;
  [
    [op.x0, op.x1, op.y0 - 0.04, op.y0 + 0.035],
    [op.x0, op.x1, op.y1 - 0.035, op.y1 + 0.04],
    [op.x1 - 0.035, op.x1 + 0.04, op.y0, op.y1],
    [op.x0 - 0.04, op.x0 + 0.035, op.y0, openingExitY0],
    [op.x0 - 0.04, op.x0 + 0.035, openingExitY1, op.y1],
  ].forEach(([x0, x1, y0, y1]) => addHouseBox(upperFloorGroup, x0, x1, y0, y1, guardBase, guardTop, MATS.frame, false, false));

  // Plan 3's stair ends at this first-floor landing; there is no second flight to the roof.
}

function buildStructuralFrame() {
  structureGroup.clear();
  const length = activePlan.houseLengthM || HOUSE.lengthM;
  const grid = getStructuralGrid(currentPlanId, length, archDelta('stair'));
  const colMat = new THREE.MeshStandardMaterial({ color: 0x0891b2, metalness: 0.25, roughness: 0.52 });
  const beamMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.18, roughness: 0.58 });
  const lower = HOUSE.plinthHeightM;
  const mid = HOUSE.plinthHeightM + HOUSE.wallHeightM;
  const upper = mid + HOUSE.wallHeightM;
  const top = currentPlanId === 'plan3' ? upper : mid;
  const elevations = currentPlanId === 'plan3' ? [mid, upper] : [mid];
  const colSize = 0.20;
  grid.xAxes.forEach((xAxis) => grid.yAxes.forEach((yAxis) => {
    addHouseBox(structureGroup, xAxis.x - colSize / 2, xAxis.x + colSize / 2, yAxis.y - colSize / 2, yAxis.y + colSize / 2, lower, top, colMat, false, false);
  }));
  elevations.forEach((elevation) => {
    const openingAtElevation = currentPlanId === 'plan3' && elevation > mid ? null : grid.stairOpening;
    const beamBot = elevation - 0.12, beamTop = elevation + 0.06;
    grid.yAxes.forEach((yAxis) => {
      for (let i = 0; i < grid.xAxes.length - 1; i++) {
        const x0 = grid.xAxes[i].x, x1 = grid.xAxes[i + 1].x;
        if (openingAtElevation && yAxis.y > openingAtElevation.y0 && yAxis.y < openingAtElevation.y1 && x0 < openingAtElevation.x1 && x1 > openingAtElevation.x0) {
          if (openingAtElevation.x0 > x0) addHouseBox(structureGroup, x0, Math.min(x1, openingAtElevation.x0), yAxis.y - 0.09, yAxis.y + 0.09, beamBot, beamTop, beamMat, false, false);
          if (openingAtElevation.x1 < x1) addHouseBox(structureGroup, Math.max(x0, openingAtElevation.x1), x1, yAxis.y - 0.09, yAxis.y + 0.09, beamBot, beamTop, beamMat, false, false);
        } else {
          addHouseBox(structureGroup, x0, x1, yAxis.y - 0.09, yAxis.y + 0.09, beamBot, beamTop, beamMat, false, false);
        }
      }
    });
    grid.xAxes.forEach((xAxis) => {
      for (let i = 0; i < grid.yAxes.length - 1; i++) {
        addHouseBox(structureGroup, xAxis.x - 0.09, xAxis.x + 0.09, grid.yAxes[i].y, grid.yAxes[i + 1].y, beamBot, beamTop, beamMat, false, false);
      }
    });
    if (openingAtElevation) {
      const op = openingAtElevation;
      [
        [op.x0 - 0.09, op.x1 + 0.09, op.y0 - 0.09, op.y0 + 0.09],
        [op.x0 - 0.09, op.x1 + 0.09, op.y1 - 0.09, op.y1 + 0.09],
        [op.x0 - 0.09, op.x0 + 0.09, op.y0, op.y1],
        [op.x1 - 0.09, op.x1 + 0.09, op.y0, op.y1],
      ].forEach(([x0, x1, y0, y1]) => addHouseBox(structureGroup, x0, x1, y0, y1, beamBot, beamTop, new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 }), false, false));
    }
  });
}

// Build Site & Trapezoidal Plot (5.735 cents)
function buildSite() {
  siteGroup.clear();

  // Surround ground plane (subtle muted earth beyond the plot)
  const surround = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0xc5cdb8, roughness: 0.98 })
  );
  surround.rotation.x = -Math.PI / 2;
  surround.position.y = -0.04;
  surround.receiveShadow = true;
  siteGroup.add(surround);

  // Exact Trapezoidal Plot Polygon in XZ
  const shape = new THREE.Shape();
  const c0 = plotToWorld(PLOT.corners[0].x, PLOT.corners[0].y);
  const c1 = plotToWorld(PLOT.corners[1].x, PLOT.corners[1].y);
  const c2 = plotToWorld(PLOT.corners[2].x, PLOT.corners[2].y);
  const c3 = plotToWorld(PLOT.corners[3].x, PLOT.corners[3].y);
  // Shape in XY mapped to XZ via rotationX(-PI/2): (x, -z)
  shape.moveTo(c0.x, -c0.z);
  shape.lineTo(c1.x, -c1.z);
  shape.lineTo(c2.x, -c2.z);
  shape.lineTo(c3.x, -c3.z);
  shape.closePath();

  const plotGeo = new THREE.ShapeGeometry(shape);
  const plotMesh = new THREE.Mesh(plotGeo, MATS.grass);
  plotMesh.rotation.x = -Math.PI / 2;
  plotMesh.position.y = 0.0;
  plotMesh.receiveShadow = true;
  siteGroup.add(plotMesh);

  // Plot Boundary Glowing Architectural Outline
  const pts = [c0, c1, c2, c3, c0].map((p) => new THREE.Vector3(p.x, 0.03, p.z));
  const borderLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: 0xf4d35e, linewidth: 2 })
  );
  siteGroup.add(borderLine);

  // West Road (24.56 m ROAD SIDE) + South Front Street
  const westRoad = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 32), MATS.asphalt);
  westRoad.position.set(-7.15, -0.01, 0);
  westRoad.rotation.y = -0.0175;
  westRoad.receiveShadow = true;
  siteGroup.add(westRoad);

  // Road dashed center markings
  for (let z = -13; z <= 13; z += 3.0) {
    const dash = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.015, 1.5),
      new THREE.MeshStandardMaterial({ color: 0xf0e6b6 })
    );
    dash.position.set(-7.15 + z * 0.0175, 0.025, z);
    siteGroup.add(dash);
  }

  // Front South road / access lane
  const southRoad = new THREE.Mesh(new THREE.BoxGeometry(22, 0.06, 4.2), MATS.asphalt);
  southRoad.position.set(-1.5, -0.01, PLOT_MID_Y + 2.3);
  southRoad.receiveShadow = true;
  siteGroup.add(southRoad);

  // Paved driveway & parking apron in front of porch (unused South yard, clamped to plot South edge!)
  const driveStartHy = Math.min(-1.6, -(layoutState.housePlacement.yOffsetM - 0.15));
  const pMin = houseToWorld(HOUSE.porchX0 - 0.4, driveStartHy);
  const pMax = houseToWorld(HOUSE.porchX1 + 0.2, 0.0);
  const driveW = Math.abs(pMax.x - pMin.x);
  const driveD = Math.abs(pMax.z - pMin.z);
  const drivePad = new THREE.Mesh(new THREE.BoxGeometry(driveW, 0.04, driveD), MATS.paver);
  drivePad.position.set((pMin.x + pMax.x) / 2, 0.02, (pMin.z + pMax.z) / 2);
  drivePad.receiveShadow = true;
  siteGroup.add(drivePad);

  // Perimeter Compound Wall (with front entry gate opening on South)
  function addSegmentWall(pA, pB, h = 1.25, t = 0.16) {
    const dx = pB.x - pA.x;
    const dz = pB.z - pA.z;
    const len = Math.hypot(dx, dz);
    const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, t), MATS.compound);
    m.position.set((pA.x + pB.x) / 2, h / 2, (pA.z + pB.z) / 2);
    m.rotation.y = -Math.atan2(dz, dx);
    m.castShadow = true;
    m.receiveShadow = true;
    siteGroup.add(m);
  }

  addSegmentWall(c1, c2); // East boundary wall
  addSegmentWall(c2, c3); // North back wall
  addSegmentWall(c3, c0); // West road-side wall
  // South front wall split for 3.6m driveway gate
  const gateLeft = plotToWorld(-1.2, 0);
  const gateRight = plotToWorld(2.8, 0);
  addSegmentWall(c0, gateLeft);
  addSegmentWall(gateRight, c1);

  // Gate pillars + open architectural iron gate leaves
  [gateLeft, gateRight].forEach((gp, idx) => {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.75, 0.35), MATS.plinth);
    pillar.position.set(gp.x, 0.875, gp.z);
    pillar.castShadow = true;
    siteGroup.add(pillar);
    // Gate light cap
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.24), MATS.lampShade);
    cap.position.set(gp.x, 1.82, gp.z);
    siteGroup.add(cap);
    // Swung-open iron gate leaf
    const gateLeaf = new THREE.Group();
    const gFrame = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.35, 0.05), MATS.frame);
    gFrame.position.set(idx === 0 ? 0.82 : -0.82, 0.72, 0);
    gFrame.castShadow = true;
    gateLeaf.add(gFrame);
    gateLeaf.position.set(gp.x, 0, gp.z);
    gateLeaf.rotation.y = idx === 0 ? -1.35 : 1.35;
    siteGroup.add(gateLeaf);
  });

  // Realistic Parked Car in the unused South Front Driveway (shows true parking scale!)
  const frontYardM = Math.max(0, layoutState.housePlacement.yOffsetM - HOUSE.porchDepthM);
  if (frontYardM >= 3.8) {
    const carGrp = new THREE.Group();
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.52, 4.15), MATS.carBody);
    lowerBody.position.y = 0.44;
    lowerBody.castShadow = true;
    carGrp.add(lowerBody);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.48, 2.15), MATS.carBody);
    cabin.position.set(0, 0.90, -0.15);
    cabin.castShadow = true;
    carGrp.add(cabin);
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.42, 2.22), MATS.glass);
    windshield.position.set(0, 0.90, -0.15);
    carGrp.add(windshield);
    // 4 Wheels + Chrome Rims
    [[-0.86, 1.25], [0.86, 1.25], [-0.86, -1.25], [0.86, -1.25]].forEach(([wx, wz]) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.22, 18), MATS.tire);
      tire.rotation.z = Math.PI / 2;
      tire.position.set(wx, 0.30, wz);
      tire.castShadow = true;
      carGrp.add(tire);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.23, 12), MATS.chrome);
      rim.rotation.z = Math.PI / 2;
      rim.position.set(wx, 0.30, wz);
      carGrp.add(rim);
    });
    // Headlights & Taillights
    [-0.60, 0.60].forEach((lx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.04), MATS.lampShade);
      hl.position.set(lx, 0.50, -2.08);
      carGrp.add(hl);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.10, 0.04), new THREE.MeshStandardMaterial({ color: 0xcc2222, emissive: 0x550000 }));
      tl.position.set(lx, 0.52, 2.08);
      carGrp.add(tl);
    });
    const carWorld = houseToWorld((HOUSE.porchX0 + HOUSE.porchX1) / 2 - 0.15, -HOUSE.porchDepthM - 2.35);
    carGrp.position.set(carWorld.x, 0.04, carWorld.z);
    siteGroup.add(carGrp);
  }

  // Garden Shrubs along front lawn
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x4b7d3e, roughness: 0.9 });
  [[-3.6, 0.9], [-2.9, 0.9], [-2.2, 0.9], [3.6, 0.9]].forEach(([sx, sy]) => {
    const sw = plotToWorld(sx, sy);
    const sh = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 1), shrubMat);
    sh.scale.set(1.2, 0.75, 1.0);
    sh.position.set(sw.x, 0.24, sw.z);
    sh.castShadow = true;
    siteGroup.add(sh);
  });

  // Landscaping trees in unused front & rear corners
  function addTree(px, py, scale = 1) {
    const w = plotToWorld(px, py);
    const grp = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11 * scale, 0.16 * scale, 1.8 * scale, 8),
      MATS.woodDark
    );
    trunk.position.y = 0.9 * scale;
    trunk.castShadow = true;
    grp.add(trunk);

    const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x4f7f42, roughness: 0.85 });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x629651, roughness: 0.85 });
    const cTop = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05 * scale, 1), leafMat1);
    cTop.position.y = 2.4 * scale;
    cTop.castShadow = true;
    grp.add(cTop);
    const cSide = new THREE.Mesh(new THREE.IcosahedronGeometry(0.78 * scale, 1), leafMat2);
    cSide.position.set(0.45 * scale, 2.05 * scale, 0.25 * scale);
    cSide.castShadow = true;
    grp.add(cSide);

    grp.position.set(w.x, 0, w.z);
    siteGroup.add(grp);
  }
  addTree(-3.5, 2.2, 1.05);
  addTree(3.5, 23.0, 1.15);
  addTree(-3.8, 22.8, 0.95);
  addTree(3.95, 1.25, 0.65);
}

// Build House Plinth, Floors, Walls with exact openings, Doors, Windows, Porch
function buildHouse() {
  houseGroup.clear();
  clickableFloors.length = 0;
  clickableArchitectureMeshes.length = 0;
  clickableOpeningMeshes.length = 0;

  const P = HOUSE.plinthHeightM;
  const WH = HOUSE.wallHeightM;
  const houseLen = activePlan.houseLengthM || HOUSE.lengthM;
  const cbDelta = archDelta('commonBath');
  const cbDrop = 0.32;
  const bathRect = commonBathBaseRect();
  const cbX0 = bathRect.x0 + cbDelta.x, cbX1 = bathRect.x1 + cbDelta.x;
  const cbY0 = bathRect.y0 + cbDelta.y, cbY1 = bathRect.y1 + cbDelta.y;

  // Main plinth carved around the sunken guest Common WC pit (-0.32 m)
  [
    [-3.65, 3.65, 0.0, cbY0],
    [-3.65, 3.65, cbY1, houseLen],
    [-3.65, cbX0, cbY0, cbY1],
    [cbX1, 3.65, cbY0, cbY1],
  ].forEach(([x0, x1, y0, y1]) => {
    addHouseBox(houseGroup, x0, x1, y0, y1, 0.0, P, MATS.plinth);
  });
  addHouseBox(houseGroup, cbX0, cbX1, cbY0, cbY1, 0.0, P - cbDrop, MATS.plinth);
  // Porch Plinth
  addHouseBox(houseGroup, PORCH.x0, PORCH.x1, PORCH.y0, PORCH.y1, 0.0, P - 0.04, MATS.plinth);
  // Porch Steps (3 steps leading South onto driveway)
  for (let s = 0; s < 3; s++) {
    const stepY0 = PORCH.y0 - (s + 1) * 0.30;
    const stepY1 = PORCH.y0 - s * 0.30;
    const stepH = (P - 0.04) * ((3 - s) / 3.4);
    addHouseBox(houseGroup, PORCH.x0 + 0.5, PORCH.x1 - 0.5, stepY0, stepY1, 0.0, stepH, MATS.paver);
  }

  // Porch Floor & Columns
  const porchFloor = addHouseBox(houseGroup, PORCH.x0 + 0.05, PORCH.x1 - 0.05, PORCH.y0 + 0.05, PORCH.y1, P - 0.04, P - 0.01, FLOOR_MATS.porch, false, true);
  porchFloor.userData = { roomId: 'porch' };
  clickableFloors.push(porchFloor);

  // Two sleek porch pillars
  const pillarSize = 0.24;
  addHouseBox(houseGroup, PORCH.x0 + 0.05, PORCH.x0 + 0.05 + pillarSize, PORCH.y0 + 0.05, PORCH.y0 + 0.05 + pillarSize, P - 0.02, P + 2.75, MATS.extWall);
  addHouseBox(houseGroup, PORCH.x1 - 0.05 - pillarSize, PORCH.x1 - 0.05, PORCH.y0 + 0.05, PORCH.y0 + 0.05 + pillarSize, P - 0.02, P + 2.75, MATS.extWall);

  // Room Floors (clickable!)
  activePlan.rooms.forEach((sourceRoom) => {
    const d = sourceRoom.id === 'common_bath' ? archDelta('commonBath') : { x: 0, y: 0 };
    const r = { ...sourceRoom, x0: sourceRoom.x0 + d.x, x1: sourceRoom.x1 + d.x, y0: sourceRoom.y0 + d.y, y1: sourceRoom.y1 + d.y };
    const floorRects = sourceRoom.floorRects || [{ x0: sourceRoom.x0, x1: sourceRoom.x1, y0: sourceRoom.y0, y1: sourceRoom.y1 }];
    const isSunkenBath = r.id === 'common_bath';
    const floorBase = isSunkenBath ? P - cbDrop : P;
    floorRects.forEach((rect) => {
      const x0 = rect.x0 + d.x, x1 = rect.x1 + d.x;
      const y0 = rect.y0 + d.y, y1 = rect.y1 + d.y;
      const fMat = FLOOR_MATS[r.floorType].clone();
      if (fMat.map) {
        fMat.map = fMat.map.clone();
        fMat.map.needsUpdate = true;
        fMat.map.repeat.set((x1 - x0) / 1.8, (y1 - y0) / 1.8);
      }
      const floor = addHouseBox(houseGroup, x0, x1, y0, y1, floorBase, floorBase + 0.02, fMat, false, true);
      floor.userData = { roomId: r.id, baseColor: fMat.color.getHex() };
      clickableFloors.push(floor);
    });
    if (isSunkenBath) {
      // Interior step-down inside D7 threshold plus tiled east plinth face down to sunken floor level.
      addHouseBox(houseGroup, r.x0, r.x0 + 0.20, r.y0 + 0.14, r.y1 - 0.14, floorBase + 0.02, P - cbDrop / 2, MATS.woodMed, false, true);
      addHouseBox(houseGroup, r.x1 - 0.015, r.x1, r.y0, r.y1, floorBase + 0.02, P, MATS.intWall, false, true);
    }
  });
  // Subtle floor band shows the continuous west-side walking route around the stair.
  addHouseBox(houseGroup, 0.30, 1.25, 4.80, 8.05, P + 0.021, P + 0.025, MATS.walkway, false, false);

  // Wall Builder with Opening Cutouts (special timber-slat treatment for screen_liv_din)
  activePlan.walls.forEach((sourceWall) => {
    const wall = movedWall(sourceWall);
    if (wall.id === 'screen_return' || wall.id === 'screen_wc_return') {
      const h = wall.height || 2.55;
      addHouseBox(houseGroup, wall.x0, wall.x1, wall.y0, wall.y1, P, P + h - 0.06, MATS.woodLight);
      addHouseBox(houseGroup, wall.x0, wall.x1, wall.y0, wall.y1, P + h - 0.06, P + h, MATS.woodDark);
      return;
    }
    if (wall.id === 'screen_liv_din') {
      const h = wall.height || 2.55;
      const shelfTop = 2.08;
      // Timber library feature wall: solid warm wood backing behind bookshelves + upper open slats for shared light.
      addHouseBox(houseGroup, wall.x0, wall.x1, wall.y0, wall.y1, P, P + shelfTop, MATS.woodLight);
      addHouseBox(houseGroup, wall.x0, wall.x0 + 0.06, wall.y0, wall.y1, P + shelfTop, P + h - 0.06, MATS.woodDark);
      addHouseBox(houseGroup, wall.x1 - 0.06, wall.x1, wall.y0, wall.y1, P + shelfTop, P + h - 0.06, MATS.woodDark);
      addHouseBox(houseGroup, wall.x0, wall.x1, wall.y0, wall.y1, P + h - 0.06, P + h, MATS.woodDark);
      const count = 11;
      const step = (wall.x1 - wall.x0 - 0.16) / (count - 1);
      for (let i = 0; i < count; i++) {
        const sx = wall.x0 + 0.08 + i * step;
        addHouseBox(houseGroup, sx - 0.018, sx + 0.018, wall.y0 + 0.02, wall.y1 - 0.02, P + shelfTop, P + h - 0.06, MATS.screenWood);
      }
      return;
    }
    if (wall.curtain) {
      const y = (wall.y0 + wall.y1) / 2;
      addHouseBox(houseGroup, wall.x0, wall.x1, y - 0.025, y + 0.025, P + wall.height - 0.08, P + wall.height - 0.03, MATS.brass);
      // Curtain panels are shown gathered at both ends; they can be drawn together to close the kitchen.
      for (const [a, b] of [[wall.x0 + 0.08, wall.x0 + 0.48], [wall.x1 - 0.48, wall.x1 - 0.08]]) {
        for (let i = 0; i < 5; i++) {
          const x = a + (i / 4) * (b - a);
          addHouseBox(houseGroup, x - 0.035, x + 0.035, y - 0.018, y + 0.018, P + 0.05, P + wall.height - 0.12, MATS.curtain, false, false);
        }
      }
      return;
    }

    const wHeight = wall.height || (wall.exterior ? WH : WH - 0.015);
    const wMat = wall.exterior ? MATS.extWall : MATS.intWall;
    const isH = (wall.x1 - wall.x0) >= (wall.y1 - wall.y0);

    // Gather all doors and windows on this wall
    const openings = [];
    activePlan.doors.map(movedDoor).filter((d) => d.wallId === wall.id).forEach((d) => {
      openings.push({
        start: isH ? d.x0 : d.y0,
        end: isH ? d.x1 : d.y1,
        sill: 0,
        top: d.height,
      });
    });
    activePlan.windows.map(movedWindow).filter((w) => w.wallId === wall.id).forEach((w) => {
      openings.push({
        start: isH ? w.x0 : w.y0,
        end: isH ? w.x1 : w.y1,
        sill: w.sill,
        top: w.sill + w.height,
      });
    });

    openings.sort((a, b) => a.start - b.start);

    const wallStart = isH ? wall.x0 : wall.y0;
    const wallEnd = isH ? wall.x1 : wall.y1;
    let cursor = wallStart;

    function emitSpan(a, b, yBot, yTop) {
      if (b - a < 0.01 || yTop - yBot < 0.01) return;
      if (isH) {
        addHouseBox(houseGroup, a, b, wall.y0, wall.y1, P + yBot, P + yTop, wMat);
      } else {
        addHouseBox(houseGroup, wall.x0, wall.x1, a, b, P + yBot, P + yTop, wMat);
      }
    }

    const wBot = wall.id.startsWith('cbath_') ? -cbDrop : 0;
    openings.forEach((op) => {
      emitSpan(cursor, op.start, wBot, wHeight);
      if (op.sill > wBot + 0.01) emitSpan(op.start, op.end, wBot, op.sill);
      if (op.top < wHeight - 0.01) emitSpan(op.start, op.end, op.top, wHeight);
      cursor = op.end;
    });
    emitSpan(cursor, wallEnd, wBot, wHeight);
  });

  // Doors (frame + slightly ajar leaf + handle)
  activePlan.doors.map(movedDoor).forEach((d) => {
    const frameT = 0.05;
    if (d.orientation === 'H') {
      const len = d.x1 - d.x0;
      const yMin = d.y - d.thickness / 2;
      const yMax = d.y + d.thickness / 2;
      // Jambs & header
      addHouseBox(houseGroup, d.x0, d.x0 + frameT, yMin, yMax, P, P + d.height, MATS.woodDark);
      addHouseBox(houseGroup, d.x1 - frameT, d.x1, yMin, yMax, P, P + d.height, MATS.woodDark);
      addHouseBox(houseGroup, d.x0, d.x1, yMin, yMax, P + d.height - frameT, P + d.height, MATS.woodDark);

      if (d.doubleDoor) {
        const leafW = (len - frameT * 2) / 2 - 0.01;
        // Left leaf ajar with glass vision strip + brass handle
        const pL = houseToWorld(d.x0 + frameT, d.y);
        const leafLGrp = new THREE.Group();
        const leafL = new THREE.Mesh(new THREE.BoxGeometry(leafW, d.height - frameT, 0.045), MATS.woodDark);
        leafL.position.set((state.mirrorX ? -1 : 1) * leafW / 2, (d.height - frameT) / 2, 0);
        leafL.castShadow = true;
        leafLGrp.add(leafL);
        const glassL = new THREE.Mesh(new THREE.BoxGeometry(0.14, d.height - 0.55, 0.052), MATS.glass);
        glassL.position.set((state.mirrorX ? -1 : 1) * (leafW - 0.16), (d.height - frameT) / 2 + 0.05, 0);
        leafLGrp.add(glassL);
        const handleL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.08), MATS.brass);
        handleL.position.set((state.mirrorX ? -1 : 1) * (leafW - 0.07), 1.02, 0);
        leafLGrp.add(handleL);
        leafLGrp.position.set(pL.x, P, pL.z);
        leafLGrp.rotation.y = (state.mirrorX ? -1 : 1) * 0.45;
        houseGroup.add(leafLGrp);

        // Right leaf with glass vision strip + brass handle
        const pR = houseToWorld(d.x1 - frameT, d.y);
        const leafRGrp = new THREE.Group();
        const leafR = new THREE.Mesh(new THREE.BoxGeometry(leafW, d.height - frameT, 0.045), MATS.woodDark);
        leafR.position.set((state.mirrorX ? 1 : -1) * leafW / 2, (d.height - frameT) / 2, 0);
        leafR.castShadow = true;
        leafRGrp.add(leafR);
        const glassR = new THREE.Mesh(new THREE.BoxGeometry(0.14, d.height - 0.55, 0.052), MATS.glass);
        glassR.position.set((state.mirrorX ? 1 : -1) * (leafW - 0.16), (d.height - frameT) / 2 + 0.05, 0);
        leafRGrp.add(glassR);
        const handleR = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.08), MATS.brass);
        handleR.position.set((state.mirrorX ? 1 : -1) * (leafW - 0.07), 1.02, 0);
        leafRGrp.add(handleR);
        leafRGrp.position.set(pR.x, P, pR.z);
        leafRGrp.rotation.y = (state.mirrorX ? 1 : -1) * -0.12;
        houseGroup.add(leafRGrp);
      } else if (!d.openArch) {
        const leafW = len - frameT * 2;
        const hxHinge = d.hingeEnd === 'start' ? d.x0 + frameT : d.x1 - frameT;
        const dirSign = d.hingeEnd === 'start' ? 1 : -1;
        const swingSign = d.swingDir === '+y' ? 1 : -1;
        const pH = houseToWorld(hxHinge, d.y);
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, d.height - frameT, 0.04), MATS.woodMed);
        leaf.geometry.translate((state.mirrorX ? -1 : 1) * dirSign * leafW / 2, (d.height - frameT) / 2, 0);
        leaf.position.set(pH.x, P, pH.z);
        leaf.rotation.y = (state.mirrorX ? -1 : 1) * dirSign * swingSign * 0.48;
        leaf.castShadow = true;
        houseGroup.add(leaf);
      }
    } else {
      const len = d.y1 - d.y0;
      const xMin = d.x - d.thickness / 2;
      const xMax = d.x + d.thickness / 2;
      addHouseBox(houseGroup, xMin, xMax, d.y0, d.y0 + frameT, P, P + d.height, MATS.woodDark);
      addHouseBox(houseGroup, xMin, xMax, d.y1 - frameT, d.y1, P, P + d.height, MATS.woodDark);
      addHouseBox(houseGroup, xMin, xMax, d.y0, d.y1, P + d.height - frameT, P + d.height, MATS.woodDark);

      if (d.pocket) {
        // Shown closed in the opening; the real pocket leaf slides into the adjacent wall.
        addHouseBox(houseGroup, xMin + 0.015, xMax - 0.015, d.y0 + frameT, d.y1 - frameT, P + 0.03, P + d.height - frameT, MATS.woodMed);
        return;
      }
      if (d.openArch) return;

      const leafW = len - frameT * 2;
      const hyHinge = d.hingeEnd === 'start' ? d.y0 + frameT : d.y1 - frameT;
      const dirSign = d.hingeEnd === 'start' ? 1 : -1;
      const swingSign = d.swingDir === '-x' ? -1 : 1;
      const pH = houseToWorld(d.x, hyHinge);
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.04, d.height - frameT, leafW), MATS.woodMed);
      leaf.geometry.translate(0, (d.height - frameT) / 2, -dirSign * leafW / 2);
      leaf.position.set(pH.x, P, pH.z);
      leaf.rotation.y = (state.mirrorX ? -1 : 1) * dirSign * swingSign * -0.5;
      leaf.castShadow = true;
      houseGroup.add(leaf);
    }
  });

  // Windows (outer frame, central mullion, sill, glass)
  activePlan.windows.map(movedWindow).forEach((w) => {
    const fT = 0.045;
    if (w.orientation === 'H') {
      const y0 = w.y - 0.04, y1 = w.y + 0.04;
      addHouseBox(houseGroup, w.x0, w.x1, w.y - 0.12, w.y + 0.12, P + w.sill - 0.03, P + w.sill, MATS.plinth);
      addHouseBox(houseGroup, w.x0, w.x0 + fT, y0, y1, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, w.x1 - fT, w.x1, y0, y1, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, w.x0, w.x1, y0, y1, P + w.sill + w.height - fT, P + w.sill + w.height, MATS.frame);
      const mid = (w.x0 + w.x1) / 2;
      addHouseBox(houseGroup, mid - 0.02, mid + 0.02, y0, y1, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, w.x0 + fT, w.x1 - fT, w.y - 0.01, w.y + 0.01, P + w.sill + 0.02, P + w.sill + w.height - fT, MATS.glass, false, false);
    } else {
      const x0 = w.x - 0.04, x1 = w.x + 0.04;
      addHouseBox(houseGroup, w.x - 0.12, w.x + 0.12, w.y0, w.y1, P + w.sill - 0.03, P + w.sill, MATS.plinth);
      addHouseBox(houseGroup, x0, x1, w.y0, w.y0 + fT, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, x0, x1, w.y1 - fT, w.y1, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, x0, x1, w.y0, w.y1, P + w.sill + w.height - fT, P + w.sill + w.height, MATS.frame);
      const mid = (w.y0 + w.y1) / 2;
      addHouseBox(houseGroup, x0, x1, mid - 0.02, mid + 0.02, P + w.sill, P + w.sill + w.height, MATS.frame);
      addHouseBox(houseGroup, w.x - 0.01, w.x + 0.01, w.y0 + fT, w.y1 - fT, P + w.sill + 0.02, P + w.sill + w.height - fT, MATS.glass, false, false);
    }
  });

  const openingHitMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  [...activePlan.doors.map(movedDoor), ...activePlan.windows.map(movedWindow)].forEach((opening) => {
    const horizontal = opening.orientation === 'H';
    const p0 = horizontal ? houseToWorld(opening.x0, opening.y) : houseToWorld(opening.x, opening.y0);
    const p1 = horizontal ? houseToWorld(opening.x1, opening.y) : houseToWorld(opening.x, opening.y1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(horizontal ? Math.abs(p1.x - p0.x) + 0.16 : 0.34, 0.04, horizontal ? 0.34 : Math.abs(p1.z - p0.z) + 0.16), openingHitMaterial);
    mesh.position.set((p0.x + p1.x) / 2, P + 0.10, (p0.z + p1.z) / 2);
    mesh.userData.openingId = opening.id;
    houseGroup.add(mesh);
    clickableOpeningMeshes.push(mesh);
  });

  const stairP = P + 0.02;
  const groundStair = activeSpiralStair();
  addSpiralStairFlight(houseGroup, groundStair.hx, groundStair.hy, stairP, WH - 0.02, groundStair);

  const archHitMaterial = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const bathDelta = archDelta('commonBath');
  const bathHitRect = commonBathBaseRect();
  [
    { id: 'stair', x0: groundStair.hx - groundStair.radiusM, x1: groundStair.hx + groundStair.radiusM, y0: groundStair.hy - groundStair.radiusM, y1: groundStair.hy + groundStair.radiusM },
    { id: 'commonBath', x0: bathHitRect.x0 - 0.10 + bathDelta.x, x1: bathHitRect.x1 + bathDelta.x, y0: bathHitRect.y0 - 0.12 + bathDelta.y, y1: bathHitRect.y1 + 0.10 + bathDelta.y },
  ].forEach((hit) => {
    const p0 = houseToWorld(hit.x0, hit.y0), p1 = houseToWorld(hit.x1, hit.y1);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(p1.x - p0.x), 0.025, Math.abs(p1.z - p0.z)), archHitMaterial);
    mesh.position.set((p0.x + p1.x) / 2, P + (hit.id === 'commonBath' ? 0.12 : 0.08), (p0.z + p1.z) / 2);
    mesh.userData.architectureId = hit.id;
    houseGroup.add(mesh);
    clickableArchitectureMeshes.push(mesh);
  });
  buildPlan3UpperFloor();
}

// Build the terrace roof; Plan 3 has a stair opening only in the first-floor slab, not in its roof.
function buildRoof() {
  roofGroup.clear();
  if (state.roofMode === 'off') return;

  const plan3TwoStorey = currentPlanId === 'plan3' && state.buildingView !== 'ground';
  const baseH = HOUSE.plinthHeightM + HOUSE.wallHeightM * (plan3TwoStorey ? 2 : 1);
  const slabT = 0.16;
  const deckT = 0.03;
  const parapetH = 0.88;

  const slabMat =
    state.roofMode === 'full' ? MATS.extWall :
    state.roofMode === 'cutaway' ? MATS.roofCutaway :
    MATS.roofWire;

  const deckMat =
    state.roofMode === 'full' ? FLOOR_MATS.porch :
    state.roofMode === 'cutaway' ? MATS.roofCutaway :
    MATS.roofWire;

  const parapetMat =
    state.roofMode === 'full' ? MATS.extWall :
    state.roofMode === 'cutaway' ? MATS.roofCutaway :
    MATS.roofWire;

  const houseLen = activePlan.houseLengthM || HOUSE.lengthM;
  const stairDelta = archDelta('stair');
  const spiral = activeSpiralStair();
  const plan3RoofHasStairOpening = currentPlanId !== 'plan3' || state.buildingView === 'ground';
  const op = plan3RoofHasStairOpening
    ? currentPlanId === 'plan3'
      ? getPlan3StairOpening(stairDelta.x, stairDelta.y)
      : { x0: spiral.hx - spiral.openingHalfM, x1: spiral.hx + spiral.openingHalfM, y0: spiral.hy - spiral.openingHalfM, y1: spiral.hy + spiral.openingHalfM }
    : null;
  // Plan 3's two-storey view has a continuous roof slab; the ground-only cutaway keeps the first-floor stair opening visible.
  const slabPieces = op ? [
    [-3.65, 3.65, 0.00, op.y0],
    [-3.65, 3.65, op.y1, houseLen],
    [-3.65, op.x0, op.y0, op.y1],
    [op.x1, 3.65, op.y0, op.y1],
  ] : [[-3.65, 3.65, 0.00, houseLen]];

  slabPieces.forEach(([x0, x1, y0, y1]) => {
    if (x1 - x0 < 0.01 || y1 - y0 < 0.01) return;
    addHouseBox(roofGroup, x0, x1, y0, y1, baseH, baseH + slabT, slabMat, state.roofMode === 'full', true);
    if (state.roofMode === 'full') {
      const dx0 = Math.max(x0, -3.49);
      const dx1 = Math.min(x1, 3.49);
      const dy0 = Math.max(y0, 0.16);
      const dy1 = Math.min(y1, houseLen - 0.16);
      if (dx1 > dx0 && dy1 > dy0) {
        const tileMat = deckMat.clone();
        if (tileMat.map) {
          tileMat.map = tileMat.map.clone();
          tileMat.map.needsUpdate = true;
          tileMat.map.repeat.set((dx1 - dx0) / 1.8, (dy1 - dy0) / 1.8);
        }
        addHouseBox(roofGroup, dx0, dx1, dy0, dy1, baseH + slabT, baseH + slabT + deckT, tileMat, false, true);
      }
    }
  });

  // Perimeter Terrace Parapet Walls + Coping Cap
  const pTop = baseH + slabT + parapetH;
  const pBot = baseH + slabT;
  const pw = 0.16;
  [
    [-3.65, 3.65, 0.00, pw],              // South parapet
    [-3.65, 3.65, houseLen - pw, houseLen], // North parapet
    [-3.65, -3.65 + pw, pw, houseLen - pw], // West parapet
    [3.65 - pw, 3.65, pw, houseLen - pw],   // East parapet
  ].forEach(([x0, x1, y0, y1]) => {
    addHouseBox(roofGroup, x0, x1, y0, y1, pBot, pTop, parapetMat, state.roofMode === 'full', true);
    if (state.roofMode === 'full') {
      addHouseBox(roofGroup, x0 - 0.02, x1 + 0.02, y0 - 0.02, y1 + 0.02, pTop, pTop + 0.05, MATS.plinth, true, true);
    }
  });

  // Safety glass and steel guard the reduced spiral opening; leave the west step-out aligned with the stair entry.
  const rTop = pBot + 0.92;
  if (op && (currentPlanId === 'plan1' || currentPlanId === 'plan2' || currentPlanId === 'plan3')) {
    const exitY0 = spiral.hy - 0.48, exitY1 = spiral.hy + 0.48;
    [
      [op.x0, op.x1, op.y1 - 0.02, op.y1 + 0.04],
      [op.x0 - 0.04, op.x0 + 0.02, op.y0, exitY0],
      [op.x0 - 0.04, op.x0 + 0.02, exitY1, op.y1],
      [op.x1 - 0.02, op.x1 + 0.04, op.y0, op.y1],
      [op.x0, op.x1, op.y0 - 0.04, op.y0 + 0.02],
    ].forEach(([x0, x1, y0, y1]) => {
      addHouseBox(roofGroup, x0, x1, y0, y1, pBot + 0.06, rTop - 0.06, MATS.glass, false, false);
      addHouseBox(roofGroup, x0, x1, y0 - 0.01, y1 + 0.01, rTop - 0.05, rTop, MATS.frame);
    });
    [[op.x0, op.y0], [op.x1, op.y0], [op.x0, op.y1], [op.x1, op.y1], [op.x0, exitY0], [op.x0, exitY1]].forEach(([px, py]) => {
      addHouseBox(roofGroup, px - 0.04, px + 0.04, py - 0.04, py + 0.04, pBot, rTop + 0.02, MATS.frame);
    });
  } else if (op) {
  const exitX0 = 2.35 + stairDelta.x;
  // North edge of opening (op.x0..op.x1 at op.y1)
  addHouseBox(roofGroup, op.x0, op.x1, op.y1 - 0.02, op.y1 + 0.04, pBot + 0.06, rTop - 0.06, MATS.glass, false, false);
  addHouseBox(roofGroup, op.x0, op.x1, op.y1 - 0.03, op.y1 + 0.05, rTop - 0.05, rTop, MATS.frame);
  // South edge over lower Flight 1 (op.x0..exitX0 at op.y0), keeping exitX0..op.x1 open for terrace step-out
  addHouseBox(roofGroup, op.x0, exitX0, op.y0 - 0.04, op.y0 + 0.02, pBot + 0.06, rTop - 0.06, MATS.glass, false, false);
  addHouseBox(roofGroup, op.x0, exitX0, op.y0 - 0.05, op.y0 + 0.03, rTop - 0.05, rTop, MATS.frame);
  // West edge of opening (op.y0..op.y1 at op.x0)
  addHouseBox(roofGroup, op.x0 - 0.04, op.x0 + 0.02, op.y0, op.y1, pBot + 0.06, rTop - 0.06, MATS.glass, false, false);
  addHouseBox(roofGroup, op.x0 - 0.05, op.x0 + 0.03, op.y0, op.y1, rTop - 0.05, rTop, MATS.frame);
  // Corner posts
  [[op.x0, op.y0], [exitX0, op.y0], [op.x0, op.y1], [op.x1, op.y1]].forEach(([px, py]) => {
    addHouseBox(roofGroup, px - 0.04, px + 0.04, py - 0.04, py + 0.04, pBot, rTop + 0.02, MATS.frame);
  });
  }

  // Flat Architectural Porch Canopy over South Sit-Out Porch
  const porchBot = HOUSE.plinthHeightM + 2.76;
  addHouseBox(roofGroup, PORCH.x0 - 0.15, PORCH.x1 + 0.15, PORCH.y0 - 0.20, PORCH.y1 + 0.05, porchBot, porchBot + 0.18, slabMat, state.roofMode === 'full', true);
}

const clickableFurnitureMeshes = [];
const furnitureGroupsById = new Map();
const selectionBoxHelper = new THREE.BoxHelper(new THREE.Object3D(), 0xf59e0b);
selectionBoxHelper.visible = false;
scene.add(selectionBoxHelper);

function buildFurnitureItemGroup(item) {
  const grp = new THREE.Group();
  const sX = (state.mirrorX ? -1 : 1) * (item.flipX ? -1 : 1);

  // Local box helper centered at (0,0) in (lx, y, lz) where +lx = East, -lz = North (+hy)
  function lBox(lx0, lx1, ly0, ly1, lz0, lz1, mat) {
    const xA = lx0 * sX, xB = lx1 * sX;
    const minX = Math.min(xA, xB), maxX = Math.max(xA, xB);
    const w = Math.max(0.01, maxX - minX);
    const h = Math.max(0.01, ly1 - ly0);
    const d = Math.max(0.01, lz1 - lz0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set((minX + maxX) / 2, (ly0 + ly1) / 2, (lz0 + lz1) / 2);
    m.castShadow = true;
    m.receiveShadow = true;
    grp.add(m);
    return m;
  }

  function lChair(cx, cz, rotRad, swivel = false) {
    const cg = new THREE.Group();
    if (swivel) {
      // Ergonomic 5-star swivel office chair
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.34, 8), MATS.chrome);
      stem.position.y = 0.23; cg.add(stem);
      for (let k = 0; k < 5; k++) {
        const ang = (k * Math.PI * 2) / 5;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.25), MATS.frame);
        arm.position.set(Math.sin(ang) * 0.12, 0.06, Math.cos(ang) * 0.12);
        arm.rotation.y = ang;
        cg.add(arm);
        const caster = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), MATS.tire);
        caster.position.set(Math.sin(ang) * 0.23, 0.024, Math.cos(ang) * 0.23);
        cg.add(caster);
      }
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.44), MATS.frame);
      seat.position.y = 0.44; seat.castShadow = true; cg.add(seat);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.05), MATS.frame);
      back.position.set(0, 0.70, -0.20); back.rotation.x = -0.10; back.castShadow = true; cg.add(back);
      [-0.22, 0.22].forEach((ax) => {
        const armR = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.03, 0.26), MATS.frame);
        armR.position.set(ax, 0.60, -0.04); cg.add(armR);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.03), MATS.chrome);
        post.position.set(ax, 0.52, -0.08); cg.add(post);
      });
    } else {
      // Sculpted dining chair with angled backrest & tapered legs
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.42), MATS.sofaFabric);
      seat.position.y = 0.45; seat.castShadow = true; cg.add(seat);
      const seatFrame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.03, 0.44), MATS.woodDark);
      seatFrame.position.y = 0.42; cg.add(seatFrame);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.41, 0.42, 0.045), MATS.sofaFabric);
      back.position.set(0, 0.68, -0.20); back.rotation.x = -0.09; back.castShadow = true; cg.add(back);
      [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]].forEach(([px, pz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.013, 0.43, 8), MATS.woodDark);
        leg.position.set(px, 0.215, pz); leg.castShadow = true; cg.add(leg);
      });
    }
    cg.position.set(cx * sX, 0, cz);
    cg.rotation.y = rotRad * sX;
    grp.add(cg);
  }

  function lLamp(cx, cy, cz, scale = 1) {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06 * scale, 0.08 * scale, 0.04 * scale, 12), MATS.brass);
    base.position.set(cx * sX, cy + 0.02 * scale, cz); grp.add(base);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012 * scale, 0.015 * scale, 0.22 * scale, 8), MATS.brass);
    stem.position.set(cx * sX, cy + 0.14 * scale, cz); grp.add(stem);
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.13 * scale, 0.16 * scale, 14), MATS.lampShade);
    shade.position.set(cx * sX, cy + 0.28 * scale, cz); shade.castShadow = true; grp.add(shade);
  }

  function lLaptop(cx, cy, cz, rotY = 0) {
    const lg = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.015, 0.22), MATS.steel);
    base.position.y = 0.008; lg.add(base);
    const scr = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.21, 0.012), MATS.frame);
    scr.position.set(0, 0.11, -0.105); scr.rotation.x = -0.22; lg.add(scr);
    const disp = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.18, 0.004), MATS.mirror);
    disp.position.set(0, 0.11, -0.098); disp.rotation.x = -0.22; lg.add(disp);
    lg.position.set(cx * sX, cy, cz);
    lg.rotation.y = rotY * sX;
    grp.add(lg);
  }

  switch (item.type) {
    case 'kitchen_hob': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0, 0.84, -hd, hd, MATS.cabinet);
      lBox(-hw - 0.015, hw + 0.015, 0.84, 0.90, -hd - 0.015, hd + 0.015, MATS.granite);
      const hobX = Math.max(-hw + 0.25, Math.min(hw - 0.25, item.hobOffsetX || 0));
      const hobZ = -Math.max(-hd + 0.23, Math.min(hd - 0.23, item.hobOffsetY || 0));
      lBox(hobX - 0.23, hobX + 0.23, 0.90, 0.93, hobZ - 0.22, hobZ + 0.22, MATS.frame);
      [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dz) => {
        const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.018, 16), MATS.steel);
        burner.position.set((hobX + dx) * sX, 0.945, hobZ + dz);
        grp.add(burner);
      }));
      if (item.hoodSide === 'west') lBox(-hw - 0.01, -hw + 0.025, 0.93, 1.55, hobZ - 0.28, hobZ + 0.28, MATS.granite);
      else lBox(hobX - 0.28, hobX + 0.28, 0.93, 1.55, hd - 0.025, hd + 0.01, MATS.granite);
      lBox(hobX - 0.28, hobX + 0.28, 1.86, 2.04, hobZ - 0.29, hobZ + 0.29, MATS.steel);
      lBox(hobX - 0.12, hobX + 0.12, 2.04, 2.62, hobZ - 0.13, hobZ + 0.13, MATS.steel);
      if (item.hoodSide === 'west') lBox(hw - 0.025, hw + 0.01, 0.18, 0.48, -hd + 0.12, hd - 0.12, MATS.woodLight);
      else lBox(-hw + 0.12, hw - 0.12, 0.18, 0.48, -hd - 0.01, -hd + 0.025, MATS.woodLight);
      break;
    }
    case 'kitchen_sink': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0, 0.84, -hd, hd, MATS.cabinet);
      lBox(-hw - 0.015, hw + 0.015, 0.84, 0.90, -hd - 0.015, hd + 0.015, MATS.granite);
      const sinkX = Math.max(-hw + 0.23, Math.min(hw - 0.23, item.sinkOffsetX || 0));
      const sinkZ = -Math.max(-hd + 0.20, Math.min(hd - 0.20, item.sinkOffsetY || 0));
      lBox(sinkX - 0.22, sinkX + 0.22, 0.90, 0.93, sinkZ - 0.19, sinkZ + 0.19, MATS.steel);
      lBox(sinkX - 0.17, sinkX + 0.17, 0.91, 0.925, sinkZ - 0.14, sinkZ + 0.14, MATS.frame);
      const faucetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), MATS.chrome);
      faucetStem.position.set((sinkX + 0.16) * sX, 1.02, sinkZ + 0.11);
      grp.add(faucetStem);
      lBox(sinkX + 0.10, sinkX + 0.23, 1.11, 1.14, sinkZ + 0.06, sinkZ + 0.10, MATS.chrome);
      if (item.w > item.d) lBox(-hw + 0.12, hw - 0.12, 0.18, 0.48, -hd - 0.01, -hd + 0.025, MATS.woodLight);
      else if (item.wallSide === 'east') lBox(-hw - 0.01, -hw + 0.025, 0.18, 0.48, -hd + 0.12, hd - 0.12, MATS.woodLight);
      else lBox(hw - 0.025, hw + 0.01, 0.18, 0.48, -hd + 0.12, hd - 0.12, MATS.woodLight);
      break;
    }
    case 'kitchen_prep': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0, 0.84, -hd, hd, MATS.cabinet);
      lBox(-hw - 0.015, hw + 0.015, 0.84, 0.90, -hd - 0.015, hd + 0.015, MATS.granite);
      const boardW = Math.min(0.90, Math.max(0.25, item.w - 0.10));
      const boardD = Math.min(0.44, Math.max(0.20, item.d - 0.10));
      const boardX = Math.max(-hw + boardW / 2 + 0.04, Math.min(hw - boardW / 2 - 0.04, item.boardOffsetX || 0));
      const boardZ = -Math.max(-hd + boardD / 2 + 0.04, Math.min(hd - boardD / 2 - 0.04, item.boardOffsetY || 0));
      lBox(boardX - boardW / 2, boardX + boardW / 2, 0.905, 0.93, boardZ - boardD / 2, boardZ + boardD / 2, MATS.woodLight);
      [
        [-0.28, -0.05, MATS.kidsBlanket1],
        [-0.08, 0.05, MATS.pillowAccent],
        [0.16, 0.09, MATS.sofaCushion],
      ].forEach(([dx, dz, material]) => {
        const vegetable = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), material);
        vegetable.scale.set(1.2, 0.38, 0.8);
        vegetable.position.set((boardX + dx) * sX, 0.965, boardZ - dz);
        grp.add(vegetable);
      });
      if (item.wallSide === 'north') lBox(-hw + 0.12, hw - 0.12, 0.18, 0.48, hd - 0.025, hd + 0.01, MATS.woodLight);
      else lBox(-hw + 0.12, hw - 0.12, 0.18, 0.48, -hd - 0.01, -hd + 0.025, MATS.woodLight);
      break;
    }
    case 'kitchen_u_ne': {
      const hw = item.w / 2, hd = item.d / 2;
      const runs = [
        [-hw, -hw + 0.60, -hd + 0.15, hd - 0.60],
        [hw - 0.60, hw, -hd + 0.95, hd - 0.60],
        [-hw + 0.90, hw, hd - 0.60, hd],
      ];
      runs.forEach(([x0, x1, z0, z1]) => {
        lBox(x0, x1, 0, 0.84, z0, z1, MATS.cabinet);
        lBox(x0 - 0.015, x1 + 0.015, 0.84, 0.90, z0 - 0.015, z1 + 0.015, MATS.granite);
      });
      [-1, 0, 1].forEach((i) => lBox(-hw + 0.57, -hw + 0.60, 0.18, 0.48, i * 0.52 - 0.20, i * 0.52 + 0.20, MATS.woodLight));
      [-1, 0, 1].forEach((i) => lBox(hw - 0.60, hw - 0.57, 0.18, 0.48, i * 0.48 - 0.16, i * 0.48 + 0.16, MATS.woodLight));
      [-0.45, 0.15, 0.75, 1.35].forEach((x) => lBox(x - 0.22, x + 0.22, 0.18, 0.48, hd - 0.60, hd - 0.57, MATS.woodLight));

      const hobX = -hw + 0.30, hobZ = -0.175;
      lBox(hobX - 0.23, hobX + 0.23, 0.90, 0.93, hobZ - 0.22, hobZ + 0.22, MATS.frame);
      [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dz) => {
        const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.018, 16), MATS.steel);
        burner.position.set((hobX + dx) * sX, 0.945, hobZ + dz);
        grp.add(burner);
      }));
      lBox(-hw + 0.02, -hw + 0.045, 0.93, 1.55, hobZ - 0.28, hobZ + 0.28, MATS.granite);
      lBox(-hw + 0.02, -hw + 0.58, 1.86, 2.04, hobZ - 0.25, hobZ + 0.25, MATS.steel);
      lBox(-hw + 0.18, -hw + 0.43, 2.04, 2.62, hobZ - 0.11, hobZ + 0.11, MATS.steel);

      const sinkX = hw - 0.30, sinkZ = 0.075;
      lBox(sinkX - 0.23, sinkX + 0.23, 0.90, 0.93, sinkZ - 0.19, sinkZ + 0.19, MATS.steel);
      lBox(sinkX - 0.18, sinkX + 0.18, 0.91, 0.925, sinkZ - 0.14, sinkZ + 0.14, MATS.frame);
      const faucetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), MATS.chrome);
      faucetStem.position.set((sinkX + 0.16) * sX, 1.02, sinkZ - 0.08);
      grp.add(faucetStem);
      lBox(sinkX + 0.10, sinkX + 0.23, 1.11, 1.14, sinkZ - 0.10, sinkZ - 0.06, MATS.chrome);

      const chopX = -0.075, chopZ = hd - 0.30;
      lBox(chopX - 0.47, chopX + 0.43, 0.905, 0.93, chopZ - 0.22, chopZ + 0.22, MATS.woodLight);
      [
        [-0.28, -0.05, MATS.kidsBlanket1],
        [-0.08, 0.05, MATS.pillowAccent],
        [0.16, 0.09, MATS.sofaCushion],
      ].forEach(([dx, dz, material]) => {
        const vegetable = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), material);
        vegetable.scale.set(1.2, 0.38, 0.8);
        vegetable.position.set((chopX + dx) * sX, 0.965, chopZ + dz);
        grp.add(vegetable);
      });
      break;
    }
    case 'kitchen_u': {
      const hw = item.w / 2, hd = item.d / 2;
      // U-counter along West (Sink under W7), South (Hob + Chimney), and North (Prep + NW gap to Laundry / NE space for Fridge)
      const runs = [
        [-hw, -hw + 0.60, -hd + 0.85, hd - 0.60],
        [-hw, hw - 0.85, hd - 0.60, hd],
        [-hw + 1.05, hw - 0.85, -hd, -hd + 0.60],
      ];
      runs.forEach(([x0, x1, z0, z1]) => {
        lBox(x0, x1, 0, 0.84, z0, z1, MATS.cabinet);
        lBox(x0 - 0.015, x1 + 0.015, 0.84, 0.90, z0 - 0.015, z1 + 0.015, MATS.granite);
      });
      // Drawer fronts face the open kitchen aisle
      [-0.45, 0.05, 0.55].forEach((z) => lBox(-hw + 0.57, -hw + 0.60, 0.18, 0.48, z - 0.20, z + 0.20, MATS.woodLight));
      [-1.15, -0.55, 0.05, 0.55].forEach((x) => lBox(x - 0.22, x + 0.22, 0.18, 0.48, hd - 0.60, hd - 0.57, MATS.woodLight));
      [-0.40, 0.15, 0.65].forEach((x) => lBox(x - 0.20, x + 0.20, 0.18, 0.48, -hd + 0.57, -hd + 0.60, MATS.woodLight));

      // 4-burner gas hob & overhead chimney along South solid wall
      const hobX = -0.35, hobZ = hd - 0.30;
      lBox(hobX - 0.23, hobX + 0.23, 0.90, 0.93, hobZ - 0.22, hobZ + 0.22, MATS.frame);
      [-0.11, 0.11].forEach((dx) => [-0.10, 0.10].forEach((dz) => {
        const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.018, 16), MATS.steel);
        burner.position.set((hobX + dx) * sX, 0.945, hobZ + dz);
        grp.add(burner);
      }));
      lBox(hobX - 0.28, hobX + 0.28, 0.93, 1.55, hd - 0.045, hd - 0.02, MATS.granite);
      lBox(hobX - 0.25, hobX + 0.25, 1.86, 2.04, hd - 0.58, hd - 0.02, MATS.steel);
      lBox(hobX - 0.11, hobX + 0.11, 2.04, 2.62, hd - 0.43, hd - 0.18, MATS.steel);

      // Recessed stainless sink under West kitchen window W7
      const sinkX = -hw + 0.30, sinkZ = -0.10;
      lBox(sinkX - 0.20, sinkX + 0.20, 0.90, 0.93, sinkZ - 0.23, sinkZ + 0.23, MATS.steel);
      lBox(sinkX - 0.15, sinkX + 0.15, 0.91, 0.925, sinkZ - 0.18, sinkZ + 0.18, MATS.frame);
      const faucetStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), MATS.chrome);
      faucetStem.position.set((sinkX - 0.16) * sX, 1.02, sinkZ);
      grp.add(faucetStem);
      lBox(sinkX - 0.22, sinkX - 0.08, 1.11, 1.14, sinkZ - 0.02, sinkZ + 0.02, MATS.chrome);

      // Prep chopping board on North counter
      const chopX = 0.10, chopZ = -hd + 0.30;
      lBox(chopX - 0.45, chopX + 0.45, 0.905, 0.93, chopZ - 0.20, chopZ + 0.20, MATS.woodLight);
      [
        [-0.25, -0.05, MATS.kidsBlanket1],
        [-0.05, 0.05, MATS.pillowAccent],
        [0.18, 0.08, MATS.sofaCushion],
      ].forEach(([dx, dz, material]) => {
        const vegetable = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), material);
        vegetable.scale.set(1.2, 0.38, 0.8);
        vegetable.position.set((chopX + dx) * sX, 0.965, chopZ + dz);
        grp.add(vegetable);
      });
      break;
    }
    case 'kitchen_l': {
      // Base cabinets + drawer fronts + granite overhang
      lBox(0.34, 0.94, 0, 0.85, -1.31, 1.32, MATS.cabinet);
      lBox(0.30, 0.95, 0.85, 0.90, -1.32, 1.34, MATS.granite);
      lBox(-0.95, 0.34, 0, 0.85, -1.31, -0.71, MATS.cabinet);
      lBox(-0.97, 0.32, 0.85, 0.90, -1.32, -0.69, MATS.granite);
      // Cabinet handles along East & North runs
      [-0.9, -0.35, 0.2, 0.8].forEach((cz) => {
        lBox(0.325, 0.34, 0.65, 0.78, cz, cz + 0.02, MATS.chrome);
      });
      [-0.75, -0.25, 0.15].forEach((cx) => {
        lBox(cx, cx + 0.02, 0.65, 0.78, -0.71, -0.695, MATS.chrome);
      });
      // Glass-top 4-burner gas hob + cast grates + chimney hood above
      lBox(-0.62, 0.12, 0.90, 0.935, -1.24, -0.77, MATS.tvScreen);
      [[-0.44, -1.11], [-0.06, -1.11], [-0.44, -0.90], [-0.06, -0.90]].forEach(([bx, bz]) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.025, 16), MATS.frame);
        b.position.set(bx * sX, 0.945, bz); grp.add(b);
      });
      // Overhead range hood & flue
      lBox(-0.65, 0.15, 1.68, 1.78, -1.30, -0.82, MATS.steel);
      lBox(-0.38, -0.12, 1.78, 2.55, -1.30, -1.04, MATS.steel);
      // Recessed stainless sink + curved gooseneck faucet
      lBox(0.42, 0.82, 0.88, 0.91, -0.28, 0.52, MATS.chrome);
      lBox(0.46, 0.78, 0.89, 0.915, -0.24, 0.48, MATS.frame);
      const tapStem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.24, 10), MATS.chrome);
      tapStem.position.set(0.84 * sX, 1.02, 0.12); grp.add(tapStem);
      const tapArc = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 8, 14, Math.PI), MATS.chrome);
      tapArc.position.set(0.77 * sX, 1.14, 0.12); grp.add(tapArc);
      // Electric kettle & coffee mug on counter
      const kettle = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.20, 12), MATS.steel);
      kettle.position.set(0.62 * sX, 1.00, -0.85); kettle.castShadow = true; grp.add(kettle);
      // Upper wall cabinets
      lBox(0.58, 0.94, 1.55, 2.25, 0.85, 1.42, MATS.cabinet);
      lBox(0.57, 0.585, 1.62, 1.85, 0.90, 0.92, MATS.chrome);
      break;
    }
    case 'kitchen_bar': {
      const hw = item.w / 2, hd = item.d / 2;
      // Open Kitchen Breakfast Counter Island + Granite Overhang + 2 Bar Stools
      lBox(-hw, hw, 0, 0.88, -hd + 0.08, hd - 0.04, MATS.woodDark);
      lBox(-hw - 0.04, hw + 0.04, 0.88, 0.93, -hd, hd, MATS.granite);
      [-0.36, 0.36].forEach((sx) => {
        // Bar stool on Dining side (+hd)
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.64, 10), MATS.chrome);
        pole.position.set(sx * sX, 0.32, hd + 0.22); grp.add(pole);
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 14), MATS.chrome);
        foot.position.set(sx * sX, 0.01, hd + 0.22); grp.add(foot);
        const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.06, 16), MATS.sofaCushion);
        seat.position.set(sx * sX, 0.66, hd + 0.22); seat.castShadow = true; grp.add(seat);
      });
      // Fruit bowl & glasses on breakfast bar
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.04, 14), MATS.woodMed);
      tray.position.set(0, 0.95, 0); grp.add(tray);
      break;
    }
    case 'fridge': {
      // Taller Double-Door Stainless Refrigerator with Water Dispenser & Chrome Handles
      lBox(-0.36, 0.36, 0.02, 1.90, -0.37, 0.37, MATS.steel);
      lBox(-0.365, -0.355, 0.06, 1.88, -0.015, 0.015, MATS.frame); // center split
      lBox(-0.365, -0.355, 0.72, 0.74, -0.36, 0.36, MATS.frame); // bottom freezer drawer split
      lBox(-0.38, -0.355, 1.15, 1.48, -0.22, -0.10, MATS.tvScreen); // water/ice dispenser
      lBox(-0.39, -0.365, 0.95, 1.65, -0.07, -0.04, MATS.chrome);
      lBox(-0.39, -0.365, 0.95, 1.65, 0.04, 0.07, MATS.chrome);
      break;
    }
    case 'dining_set_8': {
      // 8-Seater Chamfered wood dining table (3+3+2) + runner + plates + centerpiece bowl
      lBox(-0.48, 0.48, 0.72, 0.78, -1.02, 1.02, MATS.woodDark);
      lBox(-0.44, 0.44, 0.68, 0.72, -0.96, 0.96, MATS.woodMed);
      [[-0.38, -0.92], [0.38, -0.92], [-0.38, 0.92], [0.38, 0.92]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.025, 0.69, 10), MATS.woodDark);
        leg.position.set(lx * sX, 0.345, lz); leg.castShadow = true; grp.add(leg);
      });
      lBox(-0.13, 0.13, 0.78, 0.788, -0.88, 0.88, MATS.pillowAccent);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.08, 0.08, 16), MATS.ceramic);
      bowl.position.set(0, 0.82, 0); grp.add(bowl);
      const f1 = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), MATS.kidsBlanket1);
      f1.position.set(-0.04, 0.87, 0.02); grp.add(f1);
      const f2 = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), MATS.sofaCushion);
      f2.position.set(0.04, 0.87, -0.02); grp.add(f2);
      [-0.64, 0.0, 0.64].forEach((cz) => {
        [-0.28, 0.28].forEach((px) => {
          const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.08, 0.015, 16), MATS.ceramic);
          pl.position.set(px * sX, 0.788, cz); grp.add(pl);
        });
        lChair(-0.76, cz, Math.PI / 2);
        lChair(0.76, cz, -Math.PI / 2);
      });
      lChair(0, -1.30, 0);
      lChair(0, 1.30, Math.PI);
      break;
    }
    case 'dining_set_6': {
      // Compact extendable six-seat table with four side chairs and two end seats.
      lBox(-0.40, 0.40, 0.72, 0.78, -0.70, 0.70, MATS.woodDark);
      lBox(-0.36, 0.36, 0.68, 0.72, -0.66, 0.66, MATS.woodMed);
      [[-0.30, -0.48], [0.30, -0.48], [-0.30, 0.48], [0.30, 0.48]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.68, 10), MATS.woodDark);
        leg.position.set(lx * sX, 0.34, lz); leg.castShadow = true; grp.add(leg);
      });
      [-0.36, 0.36].forEach((z) => {
        const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.08, 0.015, 16), MATS.ceramic);
        plate.position.set(0, 0.79, z); grp.add(plate);
        lChair(-0.58, z, Math.PI / 2);
        lChair(0.58, z, -Math.PI / 2);
      });
      break;
    }
    case 'laundry_set': {
      // Front-Load Washing Machine (left) + 3-Tier Storage Rack with Bins & Laundry Basket (right)
      // Washing machine (-0.68..-0.06, y 0..0.86, lz -0.32..0.32)
      lBox(-0.68, -0.06, 0.02, 0.86, -0.32, 0.32, MATS.ceramic);
      lBox(-0.66, -0.08, 0.72, 0.84, -0.33, -0.31, MATS.steel); // control panel
      const drumRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.025, 10, 20), MATS.chrome);
      drumRing.position.set(-0.37 * sX, 0.43, -0.325); grp.add(drumRing);
      const drumGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 18), MATS.glass);
      drumGlass.rotation.x = Math.PI / 2;
      drumGlass.position.set(-0.37 * sX, 0.43, -0.32); grp.add(drumGlass);
      // Storage shelving rack (0.04..0.70, y 0..1.75)
      [[0.06, -0.28], [0.68, -0.28], [0.06, 0.28], [0.68, 0.28]].forEach(([rx, rz]) => {
        lBox(rx - 0.02, rx + 0.02, 0, 1.75, rz - 0.02, rz + 0.02, MATS.frame);
      });
      [0.12, 0.65, 1.18, 1.70].forEach((sy) => {
        lBox(0.04, 0.70, sy, sy + 0.03, -0.30, 0.30, MATS.woodMed);
      });
      // Storage boxes & laundry basket on shelves
      lBox(0.12, 0.62, 0.15, 0.45, -0.22, 0.22, MATS.sofaFabric);
      lBox(0.14, 0.38, 0.68, 0.94, -0.20, 0.20, MATS.pillowAccent);
      lBox(0.42, 0.64, 0.68, 0.90, -0.20, 0.20, MATS.bookBlue);
      lBox(0.14, 0.58, 1.21, 1.48, -0.20, 0.20, MATS.cabinet);
      break;
    }
    case 'dining_set_10': {
      // Chamfered wood dining table + runner + 10 plates + fruit bowl centerpiece
      lBox(-0.52, 0.52, 0.72, 0.78, -1.26, 1.26, MATS.woodDark);
      lBox(-0.48, 0.48, 0.68, 0.72, -1.20, 1.20, MATS.woodMed);
      [[-0.42, -1.16], [0.42, -1.16], [-0.42, 1.16], [0.42, 1.16]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.025, 0.69, 10), MATS.woodDark);
        leg.position.set(lx * sX, 0.345, lz); leg.castShadow = true; grp.add(leg);
      });
      // Center table runner & centerpiece bowl
      lBox(-0.14, 0.14, 0.78, 0.788, -1.10, 1.10, MATS.pillowAccent);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.09, 0.08, 16), MATS.ceramic);
      bowl.position.set(0, 0.82, 0); grp.add(bowl);
      const fruit1 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), MATS.kidsBlanket1);
      fruit1.position.set(-0.04, 0.87, 0.02); grp.add(fruit1);
      const fruit2 = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), MATS.sofaCushion);
      fruit2.position.set(0.04, 0.87, -0.02); grp.add(fruit2);
      // Ceramic dinner plates at places
      [-0.95, -0.32, 0.32, 0.95].forEach((cz) => {
        [-0.32, 0.32].forEach((px) => {
          const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.015, 16), MATS.ceramic);
          pl.position.set(px * sX, 0.788, cz); grp.add(pl);
        });
        lChair(-0.82, cz, Math.PI / 2);
        lChair(0.82, cz, -Math.PI / 2);
      });
      lChair(0, -1.55, 0);
      lChair(0, 1.55, Math.PI);
      break;
    }
    case 'rug': {
      lBox(-item.w / 2, item.w / 2, 0, 0.015, -item.d / 2, item.d / 2, MATS.rug);
      break;
    }
    case 'sofa3': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0.08, 0.28, -hd, hd, MATS.woodDark);
      [-hw + 0.18, 0, hw - 0.18].forEach((sx, idx) => {
        const cw = (item.w - 0.36) / 3 - 0.02;
        lBox(sx - cw / 2 + 0.17 * (idx === 0 ? 1 : 0) - 0.17 * (idx === 2 ? 1 : 0), sx + cw / 2, 0.28, 0.43, -hd + 0.18, hd - 0.02, MATS.sofaFabric);
      });
      lBox(-hw, hw, 0.43, 0.82, -hd, -hd + 0.20, MATS.sofaFabric);
      lBox(-hw, -hw + 0.17, 0.28, 0.62, -hd, hd, MATS.sofaFabric);
      lBox(hw - 0.17, hw, 0.28, 0.62, -hd, hd, MATS.sofaFabric);
      lBox(-hw + 0.23, -hw + 0.50, 0.43, 0.69, -hd + 0.21, -hd + 0.44, MATS.sofaCushion);
      lBox(hw - 0.50, hw - 0.23, 0.43, 0.69, -hd + 0.21, -hd + 0.44, MATS.pillowAccent);
      break;
    }
    case 'sectional_sofa': {
      const hw = item.w / 2, hd = item.d / 2;
      const arm = 0.17, depth = 0.86;
      // Walnut plinth & tapered legs
      lBox(-hw, hw, 0.08, 0.16, -hd, -hd + depth, MATS.woodDark);
      lBox(hw - depth, hw, 0.08, 0.16, -hd + depth, hd, MATS.woodDark);
      // Base upholstery
      lBox(-hw, hw, 0.16, 0.30, -hd, -hd + depth, MATS.sofaFabric);
      lBox(hw - depth, hw, 0.16, 0.30, -hd + depth, hd, MATS.sofaFabric);
      // Individual plush seat cushions with seams
      [[-0.95, -0.32], [-0.30, 0.30], [0.32, 0.94]].forEach(([x0, x1]) => {
        lBox(x0, x1, 0.30, 0.44, -hd + 0.20, -hd + depth - 0.01, MATS.sofaFabric);
        lBox(x0 + 0.02, x1 - 0.02, 0.44, 0.78, -hd + 0.16, -hd + 0.32, MATS.sofaFabric);
      });
      [[-0.78, -0.02], [0.00, 0.76], [0.78, 1.48]].forEach(([z0, z1]) => {
        lBox(hw - depth + 0.01, hw - 0.20, 0.30, 0.44, z0, z1, MATS.sofaFabric);
        lBox(hw - 0.32, hw - 0.16, 0.44, 0.78, z0 + 0.02, z1 - 0.02, MATS.sofaFabric);
      });
      // Outer frame backrests & armrests
      lBox(-hw, hw, 0.30, 0.85, -hd, -hd + 0.16, MATS.sofaFabric);
      lBox(hw - 0.16, hw, 0.30, 0.85, -hd, hd, MATS.sofaFabric);
      lBox(-hw, -hw + arm, 0.30, 0.64, -hd, -hd + depth, MATS.sofaFabric);
      lBox(hw - depth, hw, 0.30, 0.64, hd - arm, hd, MATS.sofaFabric);
      // Layered throw cushions
      lBox(-hw + arm + 0.05, -hw + arm + 0.34, 0.44, 0.72, -hd + 0.24, -hd + 0.46, MATS.sofaCushion);
      lBox(hw - 0.48, hw - 0.24, 0.44, 0.72, -hd + 0.24, -hd + 0.52, MATS.pillowAccent);
      lBox(hw - 0.48, hw - 0.24, 0.44, 0.72, hd - arm - 0.38, hd - arm - 0.08, MATS.sofaCushion);
      [[-hw + 0.06, -hd + 0.06], [hw - 0.06, -hd + 0.06], [-hw + 0.06, -hd + depth - 0.06], [hw - 0.06, hd - 0.06], [hw - depth + 0.06, hd - 0.06]].forEach(([fx, fz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.015, 0.08, 8), MATS.woodDark);
        leg.position.set(fx * sX, 0.04, fz); grp.add(leg);
      });
      break;
    }
    case 'coffee_table': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0.34, 0.39, -hd, hd, MATS.woodDark);
      lBox(-hw + 0.05, hw - 0.05, 0.14, 0.17, -hd + 0.06, hd - 0.06, MATS.woodMed); // lower shelf
      [[-hw + 0.06, -hd + 0.06], [hw - 0.06, -hd + 0.06], [-hw + 0.06, hd - 0.06], [hw - 0.06, hd - 0.06]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.34, 8), MATS.frame);
        leg.position.set(lx * sX, 0.17, lz); leg.castShadow = true; grp.add(leg);
      });
      // Decorative tray, books & cup
      lBox(-0.14, 0.08, 0.39, 0.42, -0.18, 0.04, MATS.bookBlue);
      lBox(-0.12, 0.06, 0.42, 0.445, -0.16, 0.02, MATS.bookGreen);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.03, 0.07, 10), MATS.ceramic);
      cup.position.set(0.14 * sX, 0.425, 0.16); grp.add(cup);
      break;
    }
    case 'lounge_chair': {
      lBox(-0.28, 0.28, 0.28, 0.36, -0.30, 0.30, MATS.woodMed);
      lBox(-0.28, -0.23, 0.28, 0.56, -0.30, 0.30, MATS.woodDark); // armrest L
      lBox(0.23, 0.28, 0.28, 0.56, -0.30, 0.30, MATS.woodDark); // armrest R
      lBox(-0.26, 0.26, 0.36, 0.80, -0.30, -0.20, MATS.woodDark);
      lBox(-0.22, 0.22, 0.36, 0.45, -0.19, 0.28, MATS.bedLinen);
      lBox(-0.22, 0.22, 0.45, 0.78, -0.20, -0.10, MATS.bedLinen);
      [[-0.24, -0.26], [0.24, -0.26], [-0.24, 0.26], [0.24, 0.26]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.28, 8), MATS.woodDark);
        leg.position.set(lx * sX, 0.14, lz); grp.add(leg);
      });
      break;
    }
    case 'queen_bed': {
      // Standard 75" x 60" (1.905 m x 1.524 m) Queen mattress inside slim frame + headboard
      const hw = item.w / 2, hd = item.d / 2;
      const matLen = Math.min(1.905, item.w - 0.14);
      const matWid = Math.min(1.524, item.d - 0.09);
      const matX0 = -hw + 0.12;
      const matX1 = matX0 + matLen;
      const matZ = matWid / 2;
      lBox(-hw, hw, 0.10, 0.40, -hd, hd, MATS.woodDark);
      lBox(-hw, -hw + 0.12, 0.10, 1.08, -hd - 0.02, hd + 0.02, MATS.woodDark);
      lBox(-hw + 0.12, -hw + 0.16, 0.42, 1.02, -matZ, matZ, MATS.sofaFabric);
      lBox(matX0, matX1, 0.40, 0.59, -matZ, matZ, MATS.bedLinen);
      lBox(matX0 + matLen * 0.42, matX1, 0.59, 0.65, -matZ, matZ, MATS.bedBlanket);
      const pillowW = 0.45;
      const pillowZ = Math.min(0.62, matZ * 0.78);
      [-1, 1].forEach((side) => {
        const zc = side * (matZ / 2);
        lBox(matX0 + 0.06, matX0 + 0.06 + pillowW, 0.60, 0.72, zc - pillowZ / 2, zc + pillowZ / 2, MATS.bedLinen);
      });
      break;
    }
    case 'l_desk': {
      lBox(-0.64, 0.63, 0.72, 0.76, -0.62, -0.12, MATS.woodLight);
      lBox(-0.64, -0.14, 0.72, 0.76, -0.12, 0.63, MATS.woodLight);
      lBox(-0.62, 0.58, 0, 0.72, -0.60, -0.16, MATS.woodMed);
      lLaptop(-0.10, 0.76, -0.38, Math.PI);
      lLamp(-0.48, 0.76, -0.45, 0.85);
      lChair(0.24, 0.24, -0.75, true);
      break;
    }
    case 'desk': {
      lBox(-0.30, 0.30, 0.72, 0.76, -0.42, 0.42, MATS.woodLight);
      lBox(-0.26, 0.28, 0, 0.72, -0.40, 0.40, MATS.woodMed);
      lLaptop(0.05, 0.76, 0.0, Math.PI / 2);
      lBox(-0.18, 0.12, 0.76, 0.82, 0.22, 0.38, MATS.bookBlue);
      lChair(-0.58, 0, -Math.PI / 2, true);
      break;
    }
    case 'desktop_desk': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0.70, 0.74, -hd, hd, MATS.woodLight);
      lBox(-hw + 0.04, -hw + 0.08, 0, 0.70, -hd + 0.04, hd - 0.04, MATS.woodMed);
      lBox(hw - 0.08, hw - 0.04, 0, 0.70, -hd + 0.04, hd - 0.04, MATS.woodMed);
      lBox(-0.035, 0.035, 0.74, 0.82, -0.16, -0.08, MATS.frame);
      lBox(-0.18, 0.18, 0.82, 1.12, -0.22, -0.18, MATS.frame);
      lBox(-0.15, 0.15, 0.85, 1.09, -0.175, -0.17, MATS.bookBlue);
      lBox(-0.20, 0.20, 0.75, 0.78, 0.01, 0.17, MATS.frame);
      lBox(0.28, 0.40, 0.02, 0.46, -0.16, 0.16, MATS.frame);
      lBox(0.31, 0.37, 0.47, 0.50, -0.08, 0.04, MATS.brass);
      lChair(0, 0.50, Math.PI, true);
      break;
    }
    case 'bookcase': {
      const hw = item.w / 2, hd = item.d / 2, shelfYs = [0.04, 0.42, 0.80, 1.18, 1.56, 1.94];
      const height = 2.08;
      lBox(-hw, -hw + 0.035, 0, height, -hd, hd, MATS.woodDark);
      lBox(hw - 0.035, hw, 0, height, -hd, hd, MATS.woodDark);
      lBox(-hw + 0.035, hw - 0.035, 0, 0.04, -hd, hd, MATS.woodMed);
      lBox(-hw + 0.035, hw - 0.035, height - 0.04, height, -hd, hd, MATS.woodMed);
      lBox(-hw + 0.035, hw - 0.035, 0.04, height - 0.04, hd - 0.025, hd, MATS.woodLight);
      shelfYs.forEach((sy) => lBox(-hw + 0.035, hw - 0.035, sy, sy + 0.032, -hd, hd, MATS.woodLight));
      const bookMats = [MATS.bookBlue, MATS.sofaCushion, MATS.pillowAccent, MATS.bedBlanket, MATS.woodDark, MATS.sofaFabric];
      const innerW = Math.max(0.40, item.w - 0.12);
      const bookCount = Math.max(3, Math.floor(innerW / 0.145));
      const pitch = innerW / bookCount;
      shelfYs.slice(0, 5).forEach((sy, row) => {
        for (let i = 0; i < bookCount; i++) {
          const bx = -innerW / 2 + i * pitch + 0.015;
          const bw = Math.min(0.11, pitch - 0.025);
          const bh = 0.24 + ((i + row) % 3) * 0.032;
          const bookMat = bookMats[(i + row) % bookMats.length];
          lBox(bx, bx + bw, sy + 0.034, sy + 0.034 + bh, -hd + 0.02, hd - 0.03, bookMat);
        }
      });
      break;
    }
    case 'wardrobe': {
      const hw = item.w / 2, hd = item.d / 2;
      lBox(-hw, hw, 0, 2.15, -hd, hd, MATS.woodMed);
      lBox(-hw + 0.02, -0.01, 0.05, 1.72, hd - 0.01, hd + 0.015, MATS.woodLight);
      lBox(0.01, hw - 0.02, 0.05, 1.72, hd - 0.01, hd + 0.015, MATS.woodLight);
      lBox(-hw + 0.02, hw - 0.02, 1.75, 2.12, hd - 0.01, hd + 0.015, MATS.woodDark); // loft doors
      lBox(-0.07, -0.04, 0.85, 1.15, hd + 0.015, hd + 0.04, MATS.brass);
      lBox(0.04, 0.07, 0.85, 1.15, hd + 0.015, hd + 0.04, MATS.brass);
      break;
    }
    case 'indian_wc': {
      // Small floor-mounted squat pan: low porcelain rim, dark bowl, and side foot rests.
      lBox(-0.31, 0.31, 0.025, 0.075, -0.41, 0.41, MATS.ceramic);
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.055, 24), MATS.ceramic);
      rim.scale.set(1, 1, 1.65);
      rim.position.set(0, 0.085, 0);
      rim.castShadow = true;
      grp.add(rim);
      const bowlMat = new THREE.MeshStandardMaterial({ color: 0x46545b, roughness: 0.42, metalness: 0.05 });
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 0.012, 22), bowlMat);
      bowl.scale.set(1, 1, 1.55);
      bowl.position.set(0, 0.115, 0);
      grp.add(bowl);
      lBox(-0.31, -0.18, 0.045, 0.065, -0.30, 0.30, MATS.ceramic);
      lBox(0.18, 0.31, 0.045, 0.065, -0.30, 0.30, MATS.ceramic);
      break;
    }
    case 'wc': {
      // Sculpted porcelain pedestal, oval bowl, lid, cistern tank + flush button
      lBox(-0.38, -0.14, 0.34, 0.78, -0.22, 0.22, MATS.ceramic); // cistern
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 10), MATS.chrome);
      btn.position.set(-0.26 * sX, 0.79, 0); grp.add(btn);
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.34, 16), MATS.ceramic);
      ped.position.set(0.08 * sX, 0.17, 0); ped.castShadow = true; grp.add(ped);
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.15, 0.16, 18), MATS.ceramic);
      bowl.scale.set(1.25, 1, 0.92);
      bowl.position.set(0.12 * sX, 0.34, 0); bowl.castShadow = true; grp.add(bowl);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.025, 18), MATS.ceramic);
      lid.scale.set(1.22, 1, 0.90);
      lid.position.set(0.12 * sX, 0.43, 0); grp.add(lid);
      break;
    }
    case 'sink': {
      // Floating vanity cabinet + vessel washbasin + chrome tap + mirror + glass shower screen nearby
      lBox(-0.26, 0.28, 0.42, 0.76, -0.32, 0.32, MATS.woodMed);
      lBox(-0.28, 0.29, 0.76, 0.80, -0.34, 0.34, MATS.ceramic);
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.11, 18), MATS.ceramic);
      basin.position.set(-0.04 * sX, 0.85, 0); basin.castShadow = true; grp.add(basin);
      const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 10), MATS.chrome);
      tap.position.set(0.18 * sX, 0.87, 0); grp.add(tap);
      lBox(0.25, 0.29, 1.05, 1.85, -0.28, 0.28, MATS.mirror); // mirror
      // Towel bar with towel
      lBox(-0.28, -0.26, 0.60, 0.62, 0.34, 0.56, MATS.chrome);
      lBox(-0.30, -0.24, 0.32, 0.62, 0.38, 0.52, MATS.pillowAccent);
      break;
    }
    case 'tap': {
      // One compact wall bib tap, positioned toward the rear wall of the common WC.
      lBox(-0.045, 0.045, 0.40, 0.48, -0.035, 0.035, MATS.chrome);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.16, 10), MATS.chrome);
      stem.position.set(0, 0.55, 0);
      grp.add(stem);
      lBox(-0.018, 0.018, 0.61, 0.64, -0.015, 0.16, MATS.chrome);
      lBox(-0.055, 0.055, 0.46, 0.49, -0.035, 0.035, MATS.chrome);
      break;
    }
    case 'bunk_bed': {
      const blanketMat = item.colorKey === 'kidsBlanket2' ? MATS.kidsBlanket2 : MATS.kidsBlanket1;
      [[-0.46, -0.95], [0.46, -0.95], [-0.46, 0.95], [0.46, 0.95]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.84, 10), MATS.woodMed);
        post.position.set(px * sX, 0.92, pz); post.castShadow = true; grp.add(post);
      });
      // Lower bunk mattress + blanket + pillow
      lBox(-0.46, 0.46, 0.22, 0.28, -0.95, 0.95, MATS.woodDark);
      lBox(-0.44, 0.44, 0.28, 0.43, -0.93, 0.93, MATS.bedLinen);
      lBox(-0.43, 0.43, 0.43, 0.47, -0.44, 0.92, blanketMat);
      lBox(-0.30, 0.30, 0.43, 0.53, -0.88, -0.58, MATS.bedLinen);
      // Upper bunk mattress + blanket + pillow + safety guard rail
      lBox(-0.46, 0.46, 1.22, 1.28, -0.95, 0.95, MATS.woodDark);
      lBox(-0.44, 0.44, 1.28, 1.43, -0.93, 0.93, MATS.bedLinen);
      lBox(-0.43, 0.43, 1.43, 1.47, -0.44, 0.92, blanketMat);
      lBox(-0.30, 0.30, 1.43, 1.53, -0.88, -0.58, MATS.bedLinen);
      lBox(-0.47, -0.43, 1.56, 1.61, -0.95, 0.95, MATS.woodMed);
      lBox(0.43, 0.47, 1.56, 1.61, -0.95, 0.20, MATS.woodMed);
      // Ladder
      lBox(0.50, 0.54, 0, 1.48, 0.30, 0.34, MATS.woodDark);
      lBox(0.50, 0.54, 0, 1.48, 0.68, 0.72, MATS.woodDark);
      for (let r = 1; r <= 4; r++) {
        lBox(0.50, 0.54, r * 0.30, r * 0.30 + 0.03, 0.32, 0.70, MATS.woodDark);
      }
      break;
    }
    case 'plant': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.13, 0.36, 16), MATS.pillowAccent);
      pot.position.y = 0.18; pot.castShadow = true; grp.add(pot);
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.03, 14), MATS.woodDark);
      soil.position.y = 0.35; grp.add(soil);
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b7a42, roughness: 0.8 });
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), leafMat);
        leaf.scale.set(0.7, 1.6, 0.45);
        leaf.position.set(Math.cos(ang) * 0.12, 0.55 + (i % 2) * 0.10, Math.sin(ang) * 0.12);
        leaf.rotation.z = -Math.cos(ang) * 0.45;
        leaf.rotation.x = Math.sin(ang) * 0.45;
        leaf.castShadow = true;
        grp.add(leaf);
      }
      break;
    }
  }

  const bathDelta = item.id === 'f_cbath_wc' || item.id === 'f_cbath_tap' ? archDelta('commonBath') : { x: 0, y: 0 };
  const w = houseToWorld(item.hx + bathDelta.x, item.hy + bathDelta.y);
  const baseY = item.id === 'f_cbath_wc' || item.id === 'f_cbath_tap'
    ? HOUSE.plinthHeightM - 0.30
    : item.type === 'lounge_chair' && item.hy < 0 ? HOUSE.plinthHeightM - 0.02 : HOUSE.plinthHeightM + 0.02;
  grp.position.set(w.x, baseY, w.z);
  grp.rotation.y = THREE.MathUtils.degToRad((state.mirrorX ? 1 : -1) * (item.rotDeg || 0));
  grp.userData.furnitureId = item.id;

  grp.traverse((child) => {
    if (child.isMesh) {
      child.userData.furnitureId = item.id;
      clickableFurnitureMeshes.push(child);
    }
  });
  return grp;
}

// Build Detailed 3D Furniture from editable layoutState
function buildFurniture() {
  furnitureGroup.clear();
  clickableFurnitureMeshes.length = 0;
  furnitureGroupsById.clear();
  selectionBoxHelper.visible = false;
  if (!state.showFurniture) return;

  layoutState.furniture.forEach((item) => {
    const grp = buildFurnitureItemGroup(item);
    furnitureGroup.add(grp);
    furnitureGroupsById.set(item.id, grp);
  });

  if (state.editMode && state.selectedFurnitureId) {
    const selGrp = furnitureGroupsById.get(state.selectedFurnitureId);
    if (selGrp) {
      selectionBoxHelper.setFromObject(selGrp);
      selectionBoxHelper.visible = true;
    }
  }
}

// Build Floating HTML Room & Plot Labels
function buildLabels() {
  labelsLayer.innerHTML = '';
  labelAnchorEls.length = 0;
  if (!state.showLabels || state.showStructure) return;

  const stats = computeAreaStats(currentPlanId);

  // Room labels
  if (!(currentPlanId === 'plan3' && state.buildingView === 'upper')) stats.roomStats.forEach((r) => {
    const bd = r.id === 'common_bath' ? archDelta('commonBath') : { x: 0, y: 0 };
    const activeStair = r.id === 'staircase' ? activeSpiralStair() : null;
    const cx = activeStair ? activeStair.hx : (r.x0 + r.x1) / 2 + bd.x;
    const cy = activeStair ? activeStair.hy : (r.y0 + r.y1) / 2 + bd.y;
    const w = houseToWorld(cx, cy);
    const el = document.createElement('div');
    el.className = 'label-pill room-label';
    el.innerHTML = `<strong>${r.shortName}</strong><span>${fmtLength(r.widthM)} × ${fmtLength(r.lengthM)}</span><span>${fmtArea(r.areaSqM, r.areaSqFt)}</span>`;
    labelsLayer.appendChild(el);
    const yLift = r.id === 'staircase' ? 2.45 : r.id === 'common_bath' ? 2.05 : r.id === 'bath_2' ? 2.25 : 1.55;
    labelAnchorEls.push({ el, pos: new THREE.Vector3(w.x, HOUSE.plinthHeightM + yLift, w.z) });
  });

  if (currentPlanId === 'plan3' && state.buildingView !== 'ground') {
    const upperBase = HOUSE.plinthHeightM + HOUSE.wallHeightM;
    const upperLayout = getPlan3UpperFloorLayout(archDelta('stair').x, archDelta('stair').y);
    PLAN3_UPPER_FLOOR.rooms.filter((r) => ['upper_bed1', 'upper_bed2', 'upper_bed3', 'upper_bath1', 'upper_bath2', 'upper_bath3', 'upper_landing', 'upper_north_landing'].includes(r.id)).forEach((r) => {
      const labelX = r.labelHx ?? (r.x0 + r.x1) / 2;
      const labelY = r.id === 'upper_north_landing' ? (upperLayout.northLanding.y0 + upperLayout.northLanding.y1) / 2 : r.labelHy ?? (r.y0 + r.y1) / 2;
      const w = houseToWorld(labelX, labelY);
      const label = document.createElement('div');
      label.className = 'label-pill room-label';
      const geometry = r.id === 'upper_landing' ? upperLayout.landing
        : r.id === 'upper_north_landing' ? upperLayout.northLanding : r;
      const roomAreaM2 = r.id === 'upper_landing' ? upperLayout.landingAreaM2
        : r.id === 'upper_north_landing' ? (geometry.x1 - geometry.x0) * (geometry.y1 - geometry.y0)
          : r.areaM2;
      label.innerHTML = `<strong>${r.name}</strong><span>${r.id === 'upper_landing' ? `Hall around Ø ${(PLAN3_SPIRAL_STAIR.radiusM * 2).toFixed(2)} m stair` : `${fmtLength(geometry.x1 - geometry.x0)} × ${fmtLength(geometry.y1 - geometry.y0)}`}</span><span>${fmtArea(roomAreaM2, roomAreaM2 * 10.7639)}</span>`;
      labelsLayer.appendChild(label);
      labelAnchorEls.push({ el: label, pos: new THREE.Vector3(w.x, upperBase + 1.55, w.z) });
    });
  }

  // Porch label
  const pw = houseToWorld((PORCH.x0 + PORCH.x1) / 2, (PORCH.y0 + PORCH.y1) / 2);
  const pel = document.createElement('div');
  pel.className = 'label-pill room-label';
  pel.innerHTML = `<strong>Sit-Out Porch</strong><span>${fmtLength(HOUSE.porchWidthM)} × ${fmtLength(HOUSE.porchDepthM)}</span><span>${fmtArea(stats.porchSqM, stats.porchSqFt)}</span>`;
  labelsLayer.appendChild(pel);
  labelAnchorEls.push({ el: pel, pos: new THREE.Vector3(pw.x, HOUSE.plinthHeightM + 1.4, pw.z) });

  // Plot boundary dimension badges
  const plotBadges = [
    { px: 0, py: 0.35, y: 0.7, text: `FRONT (SOUTH) • ${fmtLength(PLOT.frontSouthM)}` },
    { px: 0, py: 24.8, y: 1.8, text: `BACK (NORTH) • ${fmtLength(PLOT.backNorthM)}` },
    { px: -5.4, py: 12.275, y: 0.9, text: `ROAD SIDE (WEST) • ${fmtLength(PLOT.westRoadM)}` },
    { px: 5.5, py: 12.275, y: 0.9, text: `EAST • ${fmtLength(PLOT.eastM)}` },
  ];
  plotBadges.forEach((b) => {
    const wp = plotToWorld(b.px, b.py);
    const el = document.createElement('div');
    el.className = 'label-pill plot-label';
    el.textContent = b.text;
    labelsLayer.appendChild(el);
    labelAnchorEls.push({ el, pos: new THREE.Vector3(wp.x, b.y, wp.z) });
  });
}

function updateLabelsPosition() {
  if (!state.showLabels) return;
  const w = container.clientWidth;
  const h = container.clientHeight;
  const v = new THREE.Vector3();
  const hudEl = document.querySelector('.hud-controls');
  const sidebarRight = hudEl && !hudEl.classList.contains('collapsed') ? 266 : 16;
  const cardOpen = !roomCard.classList.contains('hidden');
  const placed = [];

  labelAnchorEls.forEach(({ el, pos }) => {
    v.copy(pos).project(camera);
    if (v.z > 1 || v.z < -1) {
      el.style.opacity = '0';
      return;
    }
    const x = Math.max(76, Math.min(w - 76, (v.x * 0.5 + 0.5) * w));
    let y = Math.max(78, Math.min(h - 48, (-v.y * 0.5 + 0.5) * h));

    if (x < sidebarRight && y < h - 110 && y > 78) {
      el.style.opacity = '0.15';
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      return;
    }
    if (cardOpen && x > w - 300 && y > h - 180) {
      el.style.opacity = '0.15';
      el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      return;
    }

    const bw = el.offsetWidth || 110;
    const bh = el.offsetHeight || 32;
    for (let attempt = 0; attempt < 4; attempt++) {
      const hit = placed.find((p) => Math.abs(p.x - x) < (p.w + bw) * 0.46 && Math.abs(p.y - y) < (p.h + bh) * 0.52);
      if (!hit) break;
      y = hit.y - (hit.h + bh) * 0.54;
    }
    placed.push({ x, y, w: bw, h: bh });

    el.style.opacity = '1';
    el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  });
}

function rebuildAll() {
  siteGroup.visible = state.showYard && !state.showStructure;
  buildSite();
  buildHouse();
  buildRoof();
  buildStructuralFrame();
  buildFurniture();
  buildLabels();
  const plan3 = currentPlanId === 'plan3';
  const groundVisible = !plan3 || state.buildingView !== 'upper';
  const upperVisible = plan3 && state.buildingView !== 'ground';
  houseGroup.visible = groundVisible && !state.showStructure;
  upperFloorGroup.visible = upperVisible && !state.showStructure;
  roofGroup.visible = !state.walkMode && !state.showStructure && !(plan3 && state.buildingView === 'upper');
  structureGroup.visible = state.showStructure;
  furnitureGroup.visible = groundVisible && !state.showStructure && state.showFurniture;
  // Update interior light positions when mirrored
  interiorLights.forEach((lt) => {
    const w = houseToWorld(lt.userData.hx, lt.userData.hy);
    lt.position.x = w.x;
    lt.position.z = w.z;
  });
}

// Lighting Presets
function applyLighting(mode) {
  state.lighting = mode;
  if (mode === 'day') {
    scene.background.set(0xdbe8f4);
    scene.fog.color.set(0xdbe8f4);
    sunLight.color.set(0xfff6e5);
    sunLight.intensity = 1.45;
    sunLight.position.set(16, 26, 14);
    hemiLight.intensity = 0.78;
    interiorLights.forEach((l) => (l.intensity = l.userData.baseIntensity));
  } else if (mode === 'sunset') {
    scene.background.set(0xf0c9a8);
    scene.fog.color.set(0xf0c9a8);
    sunLight.color.set(0xffaa66);
    sunLight.intensity = 1.3;
    sunLight.position.set(-22, 9, 10);
    hemiLight.intensity = 0.55;
    interiorLights.forEach((l) => (l.intensity = l.userData.baseIntensity * 1.8));
  } else {
    scene.background.set(0x131c29);
    scene.fog.color.set(0x131c29);
    sunLight.color.set(0x6b88b5);
    sunLight.intensity = 0.35;
    sunLight.position.set(12, 20, -14);
    hemiLight.intensity = 0.25;
    interiorLights.forEach((l) => (l.intensity = l.userData.baseIntensity * 3.8));
  }
}

// Camera Presets (offset slightly right of the left control dock)
function setCameraPreset(preset) {
  if (state.walkMode) setWalkMode(false);
  if (preset === 'overview') {
    camera.position.set(17.5, 16.5, 22.5);
    controls.target.set(-2.2, 1.0, -0.5);
  } else if (preset === 'top') {
    camera.position.set(-2.2, 28, 0.01);
    controls.target.set(-2.2, 0.5, -0.8);
  } else if (preset === 'front') {
    camera.position.set(-2.0, 7.2, 22.0);
    controls.target.set(-2.0, 1.5, 1.5);
  } else if (preset === 'road') {
    camera.position.set(-22, 9.0, 4.5);
    controls.target.set(0, 1.5, -1.5);
  } else if (preset === 'interior') {
    const camW = houseToWorld(1.25, 0.65);
    const tgtW = houseToWorld(2.05, 4.10);
    camera.position.set(camW.x, HOUSE.plinthHeightM + 1.85, camW.z);
    controls.target.set(tgtW.x, HOUSE.plinthHeightM + 0.95, tgtW.z);
  }
  controls.update();
}

// ==================== INTERACTIVE SELECTION & 3D DIRECT DRAG EDITING ====================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const dragFloorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -(HOUSE.plinthHeightM + 0.02));
const dragIntersectPt = new THREE.Vector3();
let pointerDownPos = { x: 0, y: 0 };
let draggingItem = null;
let draggingArchitecture = null;
let draggingOpeningId = null;
let dragOffsetHx = 0;
let dragOffsetHy = 0;
let openingStartCoord = 0;
let openingStartOffset = 0;
let dragDidMove = false;
let walkPointerActive = false;
let walkYaw = 0;
let walkPitch = 0;
let walkSavedView = null;
const walkKeys = new Set();

const inspectorEl = document.getElementById('item-inspector');
const iiTitle = document.getElementById('ii-title');
const iiCoords = document.getElementById('ii-coords');
const iiFlipBtn = document.getElementById('ii-flip');
const editPanelEl = document.getElementById('edit-panel');
const btnEditMode = document.getElementById('btn-edit-mode');
const hudHintEl = document.getElementById('hud-hint');
const walkModeButton = document.getElementById('btn-walk-mode');

function setWalkCameraDirection() {
  const horizontal = Math.cos(walkPitch);
  const direction = new THREE.Vector3(
    Math.sin(walkYaw) * horizontal,
    Math.sin(walkPitch),
    -Math.cos(walkYaw) * horizontal,
  );
  camera.lookAt(camera.position.clone().add(direction));
}

function walkingFloorIsUpper() {
  return currentPlanId === 'plan3' && state.buildingView === 'upper';
}

function beginWalkMode() {
  if (state.editMode) setEditMode(false);
  walkSavedView = {
    position: camera.position.clone(),
    target: controls.target.clone(),
    buildingView: state.buildingView,
  };
  if (currentPlanId === 'plan3' && state.buildingView !== 'upper') {
    state.buildingView = 'ground';
    syncPlanChrome();
  }

  const upper = walkingFloorIsUpper();
  const start = upper ? houseToWorld(0.92, 7.05) : houseToWorld(1.25, 0.65);
  camera.position.set(start.x, HOUSE.plinthHeightM + (upper ? HOUSE.wallHeightM : 0) + 1.62, start.z);
  walkYaw = 0;
  walkPitch = 0;
  state.walkMode = true;
  controls.enabled = false;
  renderer.domElement.style.cursor = 'crosshair';
  if (walkModeButton) {
    walkModeButton.classList.add('active');
    walkModeButton.setAttribute('aria-pressed', 'true');
    walkModeButton.textContent = '✓ Walk Mode ON · Esc to exit';
  }
  hudHintEl.textContent = 'Walk Mode: ↑ / ↓ move · ← / → turn · A / D sidestep · drag to look · Esc to exit';
  labelsLayer.style.display = 'none';
  rebuildAll();
  setWalkCameraDirection();
}

function endWalkMode() {
  if (!state.walkMode) return;
  state.walkMode = false;
  walkKeys.clear();
  walkPointerActive = false;
  controls.enabled = true;
  renderer.domElement.style.cursor = state.editMode ? 'crosshair' : 'grab';
  if (walkModeButton) {
    walkModeButton.classList.remove('active');
    walkModeButton.setAttribute('aria-pressed', 'false');
    walkModeButton.textContent = 'Walk Inside the House';
  }
  if (walkSavedView) {
    state.buildingView = walkSavedView.buildingView;
    camera.position.copy(walkSavedView.position);
    controls.target.copy(walkSavedView.target);
    walkSavedView = null;
  }
  labelsLayer.style.display = '';
  syncPlanChrome();
  rebuildAll();
  controls.update();
  hudHintEl.textContent = 'Drag to orbit · Right-drag to pan · Scroll to zoom · Click any room floor for exact dimensions';
}

function setWalkMode(on) {
  if (on) beginWalkMode();
  else endWalkMode();
}

function walkPointBlocked(hx, hy) {
  const radius = 0.19;
  if (hx < -4.25 || hx > 4.25 || hy < -1.9 || hy > 24.7) return true;

  const upper = walkingFloorIsUpper();
  const walls = upper ? PLAN3_UPPER_FLOOR.walls : activePlan.walls;
  const doors = (upper ? PLAN3_UPPER_FLOOR.doors : activePlan.doors).map((door) => upper ? door : movedDoor(door));
  for (const sourceWall of walls) {
    const wall = upper ? sourceWall : movedWall(sourceWall);
    const overlaps = hx + radius > wall.x0 && hx - radius < wall.x1
      && hy + radius > wall.y0 && hy - radius < wall.y1;
    if (!overlaps) continue;
    const doorway = doors.some((door) => {
      if (door.wallId !== wall.id) return false;
      return door.orientation === 'H'
        ? hx >= door.x0 + radius && hx <= door.x1 - radius
        : hy >= door.y0 + radius && hy <= door.y1 - radius;
    });
    if (!doorway) return true;
  }

  if (upper) {
    const opening = getPlan3StairOpening(archDelta('stair').x, archDelta('stair').y);
    if (hx + radius > opening.x0 && hx - radius < opening.x1
      && hy + radius > opening.y0 && hy - radius < opening.y1) return true;
  }
  return false;
}

function walkTryFloorChange() {
  if (currentPlanId !== 'plan3') return;
  const here = worldToHouse(camera.position.x, camera.position.z);
  const stair = activeSpiralStair();
  if (Math.hypot(here.hx - stair.hx, here.hy - stair.hy) > 1.55) {
    hudHintEl.textContent = 'Move closer to the spiral stair, then press E to change floors.';
    return;
  }
  const goingUp = !walkingFloorIsUpper();
  state.buildingView = goingUp ? 'upper' : 'ground';
  const landing = houseToWorld(goingUp ? 0.92 : stair.hx, stair.hy);
  camera.position.set(landing.x, HOUSE.plinthHeightM + (goingUp ? HOUSE.wallHeightM : 0) + 1.62, landing.z);
  syncPlanChrome();
  rebuildAll();
  setWalkCameraDirection();
  hudHintEl.textContent = `Walk Mode · ${goingUp ? 'First floor' : 'Ground floor'} · Press E near the stair to change floors · Esc to exit`;
}

function updateWalkMovement(deltaSeconds) {
  if (!state.walkMode || walkKeys.size === 0) return;
  const forward = (walkKeys.has('arrowup') || walkKeys.has('w') ? 1 : 0)
    - (walkKeys.has('arrowdown') || walkKeys.has('s') ? 1 : 0);
  const strafe = (walkKeys.has('d') ? 1 : 0) - (walkKeys.has('a') ? 1 : 0);
  const turn = (walkKeys.has('arrowright') ? 1 : 0) - (walkKeys.has('arrowleft') ? 1 : 0);
  walkYaw += turn * 1.85 * deltaSeconds;

  const length = Math.hypot(forward, strafe);
  if (length > 0) {
    const step = Math.min(2.5 * deltaSeconds, 0.15);
    const count = Math.max(1, Math.ceil(step / 0.06));
    for (let i = 0; i < count; i++) {
      const move = step / count / length;
      const dx = (Math.sin(walkYaw) * forward + Math.cos(walkYaw) * strafe) * move;
      const dz = (-Math.cos(walkYaw) * forward + Math.sin(walkYaw) * strafe) * move;
      const current = worldToHouse(camera.position.x, camera.position.z);
      const candidateX = worldToHouse(camera.position.x + dx, camera.position.z).hx;
      const candidateY = worldToHouse(camera.position.x, camera.position.z + dz).hy;
      if (!walkPointBlocked(candidateX, current.hy)) camera.position.x += dx;
      const afterX = worldToHouse(camera.position.x, camera.position.z);
      if (!walkPointBlocked(afterX.hx, candidateY)) camera.position.z += dz;
    }
  }
  setWalkCameraDirection();
}

function snapVal(v) {
  return state.snapGrid ? Math.round(v * 10) / 10 : +v.toFixed(2);
}

function getSelectedItem() {
  return layoutState.furniture.find((f) => f.id === state.selectedFurnitureId) || null;
}

function updateInspectorUI() {
  const item = getSelectedItem();
  if (!state.editMode || !item) {
    inspectorEl.classList.add('hidden');
    selectionBoxHelper.visible = false;
    return;
  }
  roomCard.classList.add('hidden');
  iiTitle.textContent = item.name;
  iiCoords.textContent = `X: ${fmtSignedLength(item.hx)}, Y: ${fmtSignedLength(item.hy)} • Rot: ${item.rotDeg || 0}°${item.flipX ? ' • Flipped' : ''}`;
  if (iiFlipBtn) iiFlipBtn.classList.toggle('active', Boolean(item.flipX));
  inspectorEl.classList.remove('hidden');
  const grp = furnitureGroupsById.get(item.id);
  if (grp) {
    selectionBoxHelper.setFromObject(grp);
    selectionBoxHelper.visible = true;
  }
}

function selectFurniture(id) {
  state.selectedFurnitureId = id;
  updateInspectorUI();
}

function applyItemTransform(item) {
  const grp = furnitureGroupsById.get(item.id);
  if (grp) {
    const bathDelta = item.id === 'f_cbath_wc' || item.id === 'f_cbath_tap' ? archDelta('commonBath') : { x: 0, y: 0 };
    const w = houseToWorld(item.hx + bathDelta.x, item.hy + bathDelta.y);
    const baseY = item.id === 'f_cbath_wc' || item.id === 'f_cbath_tap'
    ? HOUSE.plinthHeightM - 0.30
    : item.type === 'lounge_chair' && item.hy < 0 ? HOUSE.plinthHeightM - 0.02 : HOUSE.plinthHeightM + 0.02;
    grp.position.set(w.x, baseY, w.z);
    grp.rotation.y = THREE.MathUtils.degToRad((state.mirrorX ? 1 : -1) * (item.rotDeg || 0));
  }
  updateInspectorUI();
}

function updatePointerNDC(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  dragDidMove = false;

  if (state.walkMode) {
    if (e.button === 0) {
      walkPointerActive = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.setPointerCapture(e.pointerId);
      e.preventDefault();
    }
    return;
  }

  if (!state.editMode || e.button !== 0) return;

  updatePointerNDC(e);
  raycaster.setFromCamera(pointer, camera);
  const oHits = raycaster.intersectObjects(clickableOpeningMeshes, false);
  if (oHits.length > 0) {
    const id = oHits[0].object.userData.openingId;
    const opening = [...activePlan.doors, ...activePlan.windows].find((item) => item.id === id);
    if (opening && raycaster.ray.intersectPlane(dragFloorPlane, dragIntersectPt)) {
      const hitHouse = worldToHouse(dragIntersectPt.x, dragIntersectPt.z);
      pushUndo();
      draggingOpeningId = id;
      openingStartOffset = layoutState.openings?.[id]?.offsetM || 0;
      openingStartCoord = opening.orientation === 'H' ? hitHouse.hx : hitHouse.hy;
      controls.enabled = false;
      renderer.domElement.style.cursor = 'grabbing';
    }
    return;
  }
  const fHits = raycaster.intersectObjects(clickableFurnitureMeshes, false);
  if (fHits.length > 0) {
    const fid = fHits[0].object.userData.furnitureId;
    const item = layoutState.furniture.find((f) => f.id === fid);
    if (item) {
      pushUndo();
      selectFurniture(fid);
      draggingItem = item;
      controls.enabled = false;
      renderer.domElement.style.cursor = 'grabbing';
      if (raycaster.ray.intersectPlane(dragFloorPlane, dragIntersectPt)) {
        const hitHouse = worldToHouse(dragIntersectPt.x, dragIntersectPt.z);
        dragOffsetHx = item.hx - hitHouse.hx;
        dragOffsetHy = item.hy - hitHouse.hy;
      }
    }
  } else {
    const aHits = raycaster.intersectObjects(clickableArchitectureMeshes, false);
    if (aHits.length > 0) {
      const id = aHits[0].object.userData.architectureId;
      const pos = layoutState.architecture?.[id];
      if (pos) {
        pushUndo();
        draggingArchitecture = id;
        state.selectedFurnitureId = null;
        controls.enabled = false;
        renderer.domElement.style.cursor = 'grabbing';
        if (raycaster.ray.intersectPlane(dragFloorPlane, dragIntersectPt)) {
          const hitHouse = worldToHouse(dragIntersectPt.x, dragIntersectPt.z);
          dragOffsetHx = pos.hx - hitHouse.hx;
          dragOffsetHy = pos.hy - hitHouse.hy;
        }
      }
    }
  }
});

renderer.domElement.addEventListener('pointermove', (e) => {
  if (state.walkMode) {
    if (walkPointerActive) {
      walkYaw += (e.clientX - pointerDownPos.x) * 0.004;
      walkPitch = THREE.MathUtils.clamp(walkPitch - (e.clientY - pointerDownPos.y) * 0.003, -1.10, 1.10);
      pointerDownPos = { x: e.clientX, y: e.clientY };
      setWalkCameraDirection();
    }
    return;
  }
  if (!state.editMode || (!draggingItem && !draggingArchitecture && !draggingOpeningId)) return;
  updatePointerNDC(e);
  raycaster.setFromCamera(pointer, camera);
  if (raycaster.ray.intersectPlane(dragFloorPlane, dragIntersectPt)) {
    const hPos = worldToHouse(dragIntersectPt.x, dragIntersectPt.z);
    if (draggingOpeningId) {
      const opening = [...activePlan.doors, ...activePlan.windows].find((item) => item.id === draggingOpeningId);
      const currentCoord = opening?.orientation === 'H' ? hPos.hx : hPos.hy;
      setOpeningOffset(draggingOpeningId, openingStartOffset + currentCoord - openingStartCoord);
      dragDidMove = true;
      rebuildAll();
      return;
    }
    if (draggingArchitecture) {
      const pos = layoutState.architecture[draggingArchitecture];
      const limits = architectureEditLimits(draggingArchitecture);
      const snapArchitecture = (value) => state.snapGrid ? Math.round(value * 20) / 20 : +value.toFixed(2);
      pos.hx = snapArchitecture(Math.max(limits.minX, Math.min(limits.maxX, hPos.hx + dragOffsetHx)));
      pos.hy = snapArchitecture(Math.max(limits.minY, Math.min(limits.maxY, hPos.hy + dragOffsetHy)));
      dragDidMove = true;
      rebuildAll();
      return;
    }
    const nx = snapVal(Math.max(-4.2, Math.min(4.2, hPos.hx + dragOffsetHx)));
    const ny = snapVal(Math.max(-2.2, Math.min(15.2, hPos.hy + dragOffsetHy)));
    if (nx !== draggingItem.hx || ny !== draggingItem.hy) dragDidMove = true;
    draggingItem.hx = nx;
    draggingItem.hy = ny;
    applyItemTransform(draggingItem);
  }
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (state.walkMode) {
    walkPointerActive = false;
    return;
  }
  if (draggingOpeningId) {
    if (!dragDidMove && undoStack.length > 0) undoStack.pop();
    else saveLayoutState(layoutState, currentPlanId);
    draggingOpeningId = null;
    controls.enabled = true;
    renderer.domElement.style.cursor = state.editMode ? 'crosshair' : 'grab';
    return;
  }
  if (draggingArchitecture) {
    if (!dragDidMove && undoStack.length > 0) undoStack.pop();
    else saveLayoutState(layoutState, currentPlanId);
    draggingArchitecture = null;
    controls.enabled = true;
    renderer.domElement.style.cursor = state.editMode ? 'crosshair' : 'grab';
    return;
  }
  if (draggingItem) {
    if (!dragDidMove && undoStack.length > 0) undoStack.pop();
    else saveLayoutState(layoutState, currentPlanId);
    draggingItem = null;
    controls.enabled = true;
    renderer.domElement.style.cursor = state.editMode ? 'crosshair' : 'grab';
    return;
  }

  if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;
  updatePointerNDC(e);
  raycaster.setFromCamera(pointer, camera);

  if (state.editMode) {
    const fHits = raycaster.intersectObjects(clickableFurnitureMeshes, false);
    if (fHits.length > 0) {
      selectFurniture(fHits[0].object.userData.furnitureId);
    } else {
      selectFurniture(null);
    }
    return;
  }

  const hits = raycaster.intersectObjects(clickableFloors, false);
  clickableFloors.forEach((f) => {
    if (f.material && f.userData.baseColor !== undefined) {
      f.material.color.setHex(f.userData.baseColor);
      f.material.emissive?.setHex(0x000000);
    }
  });

  if (hits.length > 0) {
    const hit = hits[0].object;
    const rid = hit.userData.roomId;
    if (hit.material && hit.material.emissive) hit.material.emissive.setHex(0x283f52);
    showRoomDetails(rid);
  } else {
    state.selectedRoomId = null;
    roomCard.classList.add('hidden');
  }
});

renderer.domElement.addEventListener('pointercancel', () => {
  walkPointerActive = false;
});

function showRoomDetails(roomId) {
  state.selectedRoomId = roomId;
  const stats = computeAreaStats(currentPlanId);
  if (roomId === 'porch') {
    roomCard.innerHTML = `
      <div class="rc-title">${PORCH.name}</div>
      <div class="rc-dim">${fmtLength(HOUSE.porchWidthM)} × ${fmtLength(HOUSE.porchDepthM)}</div>
      <div class="rc-area">${fmtArea(stats.porchSqM, stats.porchSqFt)}</div>
      <p class="rc-note">Raised entry sit-out with 2 lounge chairs, dual columns, and front steps to driveway.</p>
    `;
    roomCard.classList.remove('hidden');
    return;
  }
  const r = stats.roomStats.find((x) => x.id === roomId);
  if (!r) {
    state.selectedRoomId = null;
    roomCard.classList.add('hidden');
    return;
  }
  roomCard.innerHTML = `
    <div class="rc-title">${r.name}</div>
    <div class="rc-dim">${fmtLength(r.widthM)} × ${fmtLength(r.lengthM)}</div>
    <div class="rc-area">${fmtArea(r.areaSqM, r.areaSqFt)}</div>
    <p class="rc-note">${r.notes}</p>
  `;
  roomCard.classList.remove('hidden');
}

// ==================== EDIT MODE CONTROLS & HOUSE SLIDERS ====================
const sliderHouseY = document.getElementById('slider-house-y');
const sliderHouseX = document.getElementById('slider-house-x');
const lblFrontSetback = document.getElementById('lbl-front-setback');
const lblSideShift = document.getElementById('lbl-side-shift');

function syncHouseSlidersUI() {
  const houseLen = activePlan.houseLengthM || HOUSE.lengthM;
  const yOff = layoutState.housePlacement.yOffsetM;
  const xOff = layoutState.housePlacement.xOffsetM;
  const frontYard = Math.max(0, yOff - HOUSE.porchDepthM);
  const rearYard = Math.max(0, PLOT.depthM - (yOff + houseLen));
  const halfW = getPlotHalfWidthAtY(yOff);
  const maxShift = Math.max(0.1, +(halfW - HOUSE.widthM / 2 - 0.25).toFixed(2));
  sliderHouseX.min = -maxShift;
  sliderHouseX.max = maxShift;
  sliderHouseY.value = yOff.toFixed(1);
  sliderHouseX.value = Math.max(-maxShift, Math.min(maxShift, xOff)).toFixed(2);
  lblFrontSetback.textContent = `${fmtLength(frontYard)} front / ${fmtLength(rearYard)} rear`;
  lblSideShift.textContent = fmtSignedLength(xOff);
}

sliderHouseY.addEventListener('input', (e) => {
  layoutState.housePlacement.yOffsetM = parseFloat(e.target.value);
  const halfW = getPlotHalfWidthAtY(layoutState.housePlacement.yOffsetM);
  const maxShift = Math.max(0.1, halfW - HOUSE.widthM / 2 - 0.25);
  layoutState.housePlacement.xOffsetM = Math.max(-maxShift, Math.min(maxShift, layoutState.housePlacement.xOffsetM));
  syncHouseSlidersUI();
  rebuildAll();
  saveLayoutState(layoutState, currentPlanId);
});

sliderHouseX.addEventListener('input', (e) => {
  layoutState.housePlacement.xOffsetM = parseFloat(e.target.value);
  syncHouseSlidersUI();
  rebuildAll();
  saveLayoutState(layoutState, currentPlanId);
});

// Populate Add Furniture Catalog
const addSelect = document.getElementById('add-furniture-select');
FURNITURE_CATALOG.forEach((c) => {
  const opt = document.createElement('option');
  opt.value = c.type;
  opt.textContent = c.name;
  addSelect.appendChild(opt);
});

document.getElementById('btn-add-furniture').addEventListener('click', () => {
  const spec = FURNITURE_CATALOG.find((c) => c.type === addSelect.value);
  if (!spec) return;
  pushUndo();
  const newItem = {
    ...spec,
    id: `f_custom_${Date.now()}`,
    hx: 1.85,
    hy: 3.00,
    rotDeg: 0,
  };
  layoutState.furniture.push(newItem);
  saveLayoutState(layoutState, currentPlanId);
  buildFurniture();
  selectFurniture(newItem.id);
});

document.getElementById('toggle-snap').addEventListener('change', (e) => {
  state.snapGrid = e.target.checked;
});

document.getElementById('btn-undo').addEventListener('click', () => {
  if (undoStack.length === 0) return;
  layoutState = JSON.parse(undoStack.pop());
  saveLayoutState(layoutState, currentPlanId);
  syncHouseSlidersUI();
  rebuildAll();
  updateInspectorUI();
});

document.getElementById('btn-reset').addEventListener('click', () => {
  pushUndo();
  layoutState = resetLayoutState(currentPlanId);
  state.selectedFurnitureId = null;
  syncHouseSlidersUI();
  rebuildAll();
  updateInspectorUI();
});

function setEditMode(on) {
  state.editMode = on;
  btnEditMode.classList.toggle('edit-on', on);
  btnEditMode.textContent = on ? '✓ Editing ON (Drag Layout & Openings)' : 'Edit & Move Items';
  editPanelEl.classList.toggle('hidden', !on);
  renderer.domElement.style.cursor = on ? 'crosshair' : 'grab';
  if (on) {
    roomCard.classList.add('hidden');
    hudHintEl.textContent = 'Edit Mode: Drag furniture, staircase, common bathroom, doors or windows • R rotates • F flips';
    syncHouseSlidersUI();
  } else {
    state.selectedFurnitureId = null;
    updateInspectorUI();
    hudHintEl.textContent = 'Drag to orbit • Right-drag to pan • Scroll to zoom • Click any room floor for exact dimensions';
  }
}

btnEditMode.addEventListener('click', () => setEditMode(!state.editMode));

// Inspector buttons
document.getElementById('ii-close').addEventListener('click', () => selectFurniture(null));

function rotateSelected(deltaDeg) {
  const item = getSelectedItem();
  if (!item) return;
  pushUndo();
  item.rotDeg = (((item.rotDeg || 0) + deltaDeg) % 360 + 360) % 360;
  applyItemTransform(item);
  saveLayoutState(layoutState, currentPlanId);
}
function flipSelected() {
  const item = getSelectedItem();
  if (!item) return;
  pushUndo();
  item.flipX = !item.flipX;
  saveLayoutState(layoutState, currentPlanId);
  buildFurniture();
  selectFurniture(item.id);
}
document.getElementById('ii-rot-l').addEventListener('click', () => rotateSelected(-45));
document.getElementById('ii-rot-r').addEventListener('click', () => rotateSelected(45));
document.getElementById('ii-rot-90').addEventListener('click', () => rotateSelected(90));
if (iiFlipBtn) iiFlipBtn.addEventListener('click', flipSelected);

document.querySelectorAll('[data-nudge]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = getSelectedItem();
    if (!item) return;
    pushUndo();
    const [dx, dy] = btn.dataset.nudge.split(',').map(Number);
    item.hx = +(item.hx + (state.mirrorX ? -dx : dx)).toFixed(2);
    item.hy = +(item.hy + dy).toFixed(2);
    applyItemTransform(item);
    saveLayoutState(layoutState, currentPlanId);
  });
});

document.getElementById('ii-dup').addEventListener('click', () => {
  const item = getSelectedItem();
  if (!item) return;
  pushUndo();
  const copy = { ...item, id: `f_copy_${Date.now()}`, hx: +(item.hx + 0.4).toFixed(2), hy: +(item.hy - 0.4).toFixed(2) };
  layoutState.furniture.push(copy);
  saveLayoutState(layoutState, currentPlanId);
  buildFurniture();
  selectFurniture(copy.id);
});

document.getElementById('ii-del').addEventListener('click', () => {
  const item = getSelectedItem();
  if (!item) return;
  pushUndo();
  layoutState.furniture = layoutState.furniture.filter((f) => f.id !== item.id);
  state.selectedFurnitureId = null;
  saveLayoutState(layoutState, currentPlanId);
  buildFurniture();
  updateInspectorUI();
});

// Keyboard shortcuts in Edit Mode
window.addEventListener('keydown', (e) => {
  if (state.walkMode) {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const key = e.key.toLowerCase();
    if (key === 'escape') {
      e.preventDefault();
      endWalkMode();
      return;
    }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)) {
      e.preventDefault();
      walkKeys.add(key);
    } else if (key === 'e' && !e.repeat) {
      e.preventDefault();
      walkTryFloorChange();
    }
    return;
  }
  if (!state.editMode || !state.selectedFurnitureId) return;
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (e.key === 'r' || e.key === 'R') {
    e.preventDefault();
    rotateSelected(90);
  } else if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    flipSelected();
  } else if (e.key === 'Delete' || e.key === 'Backspace') {
    e.preventDefault();
    document.getElementById('ii-del').click();
  } else if (e.key.startsWith('Arrow')) {
    e.preventDefault();
    const item = getSelectedItem();
    if (!item) return;
    pushUndo();
    const step = e.shiftKey ? 0.25 : 0.10;
    const signX = state.mirrorX ? -1 : 1;
    if (e.key === 'ArrowLeft') item.hx = +(item.hx - step * signX).toFixed(2);
    if (e.key === 'ArrowRight') item.hx = +(item.hx + step * signX).toFixed(2);
    if (e.key === 'ArrowUp') item.hy = +(item.hy + step).toFixed(2);
    if (e.key === 'ArrowDown') item.hy = +(item.hy - step).toFixed(2);
    applyItemTransform(item);
    saveLayoutState(layoutState, currentPlanId);
  }
});

window.addEventListener('keyup', (e) => walkKeys.delete(e.key.toLowerCase()));
window.addEventListener('blur', () => walkKeys.clear());

// Wire UI Controls
const hudControlsEl = document.querySelector('.hud-controls');
const btnToggleHud = document.getElementById('btn-toggle-hud');
if (btnToggleHud && hudControlsEl) {
  if (window.innerWidth <= 768) {
    hudControlsEl.classList.add('collapsed');
    btnToggleHud.textContent = 'Controls';
    controls.target.set(0, 1.0, -0.5);
    camera.position.set(18, 16, 22);
    controls.update();
    hudHintEl.textContent = 'Drag to orbit • Pinch to zoom • Tap room for size';
  }
  btnToggleHud.addEventListener('click', () => {
    const collapsed = hudControlsEl.classList.toggle('collapsed');
    btnToggleHud.textContent = collapsed ? (window.innerWidth <= 768 ? 'Controls' : 'Show Controls') : 'Hide Controls';
  });
}

const btnShare = document.getElementById('btn-share');
if (btnShare) {
  btnShare.addEventListener('click', async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Our Dream Home 3D Plan (5.735 Cents)', url });
        return;
      } catch (err) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      const orig = btnShare.textContent;
      btnShare.textContent = '✓ Link Copied';
      setTimeout(() => (btnShare.textContent = orig), 1800);
    } catch (err) {
      window.prompt('Copy this link to share:', url);
    }
  });
}

document.querySelectorAll('[data-cam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-cam]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    setCameraPreset(btn.dataset.cam);
  });
});

if (walkModeButton) walkModeButton.addEventListener('click', () => setWalkMode(!state.walkMode));

document.querySelectorAll('[data-roof]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-roof]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.roofMode = btn.dataset.roof;
    buildRoof();
  });
});

document.querySelectorAll('[data-building-view]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (currentPlanId !== 'plan3') return;
    if (state.walkMode) endWalkMode();
    state.buildingView = btn.dataset.buildingView;
    document.querySelectorAll('[data-building-view]').forEach((b) => b.classList.toggle('active', b === btn));
    rebuildAll();
  });
});

const structureViewButton = document.getElementById('toggle-structure-view');
if (structureViewButton) structureViewButton.addEventListener('click', () => {
  state.showStructure = !state.showStructure;
  structureViewButton.classList.toggle('active', state.showStructure);
  structureViewButton.setAttribute('aria-pressed', String(state.showStructure));
  structureViewButton.textContent = state.showStructure ? '✓ Structure only shown' : 'Show structure only';
  rebuildAll();
});

document.querySelectorAll('[data-light]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-light]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyLighting(btn.dataset.light);
  });
});

document.getElementById('toggle-yard').addEventListener('change', (e) => {
  state.showYard = e.target.checked;
  siteGroup.visible = state.showYard && !state.showStructure;
});

document.getElementById('toggle-furniture').addEventListener('change', (e) => {
  state.showFurniture = e.target.checked;
  buildFurniture();
});

document.getElementById('toggle-labels').addEventListener('change', (e) => {
  state.showLabels = e.target.checked;
  buildLabels();
});

const unitSelect3D = document.getElementById('unit-select-3d');
unitSelect3D.value = state.unitMode;
unitSelect3D.addEventListener('change', (e) => {
  state.unitMode = e.target.value;
  localStorage.setItem(UNIT_MODE_STORAGE_KEY, state.unitMode);
  buildLabels();
  populateSummary();
  syncHouseSlidersUI();
  if (state.selectedRoomId && !roomCard.classList.contains('hidden')) showRoomDetails(state.selectedRoomId);
  if (state.selectedFurnitureId) updateInspectorUI();
});

document.getElementById('toggle-mirror').addEventListener('change', (e) => {
  state.mirrorX = e.target.checked;
  localStorage.setItem('homeplan_mirrorX', state.mirrorX ? '1' : '0');
  rebuildAll();
});

// Populate summary and header dimensions in the selected units.
function syncPlanChrome() {
  document.querySelectorAll('.plan-pill[data-plan]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.plan === currentPlanId);
  });
  const badgeEl = document.getElementById('plan-badge-3d');
  if (badgeEl) badgeEl.textContent = activePlan.title;
  const floorControls = document.getElementById('building-floor-controls');
  if (floorControls) floorControls.classList.toggle('hidden', currentPlanId !== 'plan3');
  document.querySelectorAll('[data-building-view]').forEach((button) => button.classList.toggle('active', button.dataset.buildingView === state.buildingView));
  if (structureViewButton) {
    structureViewButton.classList.toggle('active', state.showStructure);
    structureViewButton.setAttribute('aria-pressed', String(state.showStructure));
    structureViewButton.textContent = state.showStructure ? '✓ Structure only shown' : 'Show structure only';
  }
  document.querySelectorAll('a[href^="2d-plan.html"]').forEach((link) => {
    link.setAttribute('href', `2d-plan.html?plan=${currentPlanId}`);
  });
}

function switchPlan(nextPlanId) {
  if (!nextPlanId || nextPlanId === currentPlanId) return;
  if (state.walkMode) endWalkMode();
  currentPlanId = setActivePlanId(nextPlanId);
  activePlan = getPlanSpec(currentPlanId);
  layoutState = loadLayoutState(currentPlanId);
  state.buildingView = currentPlanId === 'plan3' ? 'all' : 'ground';
  undoStack.length = 0;
  state.selectedRoomId = null;
  state.selectedFurnitureId = null;
  roomCard.classList.add('hidden');
  syncPlanChrome();
  syncHouseSlidersUI();
  rebuildAll();
  populateSummary();
  updateInspectorUI();
}

document.querySelectorAll('.plan-pill[data-plan]').forEach((btn) => {
  btn.addEventListener('click', () => switchPlan(btn.dataset.plan));
});

function populateSummary() {
  const stats = computeAreaStats(currentPlanId);
  const upperSlabM2 = currentPlanId === 'plan3'
    ? HOUSE.widthM * PLAN3_UPPER_FLOOR.lengthM - (PLAN3_UPPER_FLOOR.stairOpening.x1 - PLAN3_UPPER_FLOOR.stairOpening.x0) * (PLAN3_UPPER_FLOOR.stairOpening.y1 - PLAN3_UPPER_FLOOR.stairOpening.y0)
    : 0;
  const totalBuiltM2 = stats.totalBuiltSqM + upperSlabM2;
  const totalBuiltSqFt = +(totalBuiltM2 * 10.76391).toFixed(1);
  const upperWallM2 = currentPlanId === 'plan3' ? PLAN3_UPPER_FLOOR.wallAreaSqM : 0;
  const totalWallM2 = stats.wallSqM + upperWallM2;
  const totalWallSqFt = +(totalWallM2 * 10.76391).toFixed(1);
  const totalUsableM2 = stats.netIndoorSqM + Math.max(0, upperSlabM2 - upperWallM2);
  const totalUsableSqFt = +(totalUsableM2 * 10.76391).toFixed(1);
  document.getElementById('plot-dimensions').textContent = `${activePlan.badge} · Front ${fmtLength(PLOT.frontSouthM)} · Road ${fmtLength(PLOT.westRoadM)}`;
  document.getElementById('stat-plot').textContent = `${PLOT.areaCents} Cents (${fmtArea(PLOT.areaSqM, PLOT.areaSqFt)})`;
  document.getElementById('stat-built').textContent = `${fmtArea(totalBuiltM2, totalBuiltSqFt)}${currentPlanId === 'plan3' ? '' : ` (${stats.usedPct}%)`}`;
  document.getElementById('stat-wall').textContent = fmtArea(totalWallM2, totalWallSqFt);
  document.getElementById('stat-usable').textContent = fmtArea(totalUsableM2, totalUsableSqFt);
  document.getElementById('stat-open').textContent = `${fmtArea(stats.openSqM, stats.openSqFt)} (${stats.openPct}%)`;
}
syncPlanChrome();
populateSummary();

// Restore mirror preference if toggled on Page 2
if (localStorage.getItem('homeplan_mirrorX') === '1') {
  state.mirrorX = true;
  document.getElementById('toggle-mirror').checked = true;
}

syncHouseSlidersUI();
rebuildAll();
applyLighting('day');

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
});

// Animation Loop
const walkClock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const deltaSeconds = Math.min(walkClock.getDelta(), 0.05);
  if (state.walkMode) updateWalkMovement(deltaSeconds);
  else controls.update();
  updateLabelsPosition();
  if (compassEl) {
    const az = state.walkMode ? walkYaw : controls.getAzimuthalAngle();
    compassEl.style.transform = `rotate(${(-az * 180) / Math.PI}deg)`;
  }
  renderer.render(scene, camera);
}
animate();
