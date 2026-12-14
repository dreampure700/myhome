// Shared architectural plan specification (all coordinates in meters)
// Plot orientation:
//   x: West (-x) to East (+x), centered on plot midline x = 0
//   y: South Front (y = 0) to North Back (y = 24.55)
// House local coordinates (hx, hy) are mapped onto the plot by (x = hx, y = HOUSE_Y0 + hy)
// or mirrored East<->West when mirrorX = true (puts Living/Dining/Kitchen on West Road Side).
import {
  WALL_THICKNESS_M, WALL_THICKNESS_IN, normalizeWallThickness,
  alignOpeningsToWalls, alignRoomsToWalls, wallFootprintArea, doorOpeningExclusions,
} from './wallGeometry.js';

export const PLOT = {
  areaCents: 5.735,
  areaSqM: 232.09,
  areaSqFt: 2498.2,
  frontSouthM: 9.08,
  backNorthM: 9.94,
  westRoadM: 24.56,
  eastM: 24.55,
  depthM: 24.55,
  // Corner coordinates (x, y) in meters
  corners: [
    { x: -4.54, y: 0.0, label: 'SW' },
    { x: 4.54, y: 0.0, label: 'SE' },
    { x: 4.97, y: 24.55, label: 'NE' },
    { x: -4.97, y: 24.55, label: 'NW' },
  ],
};

export const HOUSE = {
  widthM: 7.30,
  lengthM: 14.50,
  yOffsetM: 6.60, // South main wall starts at y = 6.60 m from South boundary
  porchDepthM: 1.60, // Porch extends South to y = 5.00 m
  porchWidthM: 3.50, // Aligns with spine wall + East public wing (hx = 0.15 to 3.65)
  porchX0: 0.15,
  porchX1: 3.65,
  wallHeightM: 3.10,
  plinthHeightM: 0.45,
  extWallT: WALL_THICKNESS_M,
  spineWallT: WALL_THICKNESS_M,
  partWallT: WALL_THICKNESS_M,
  spineX0: 0.225 - WALL_THICKNESS_M / 2,
  spineX1: 0.225 + WALL_THICKNESS_M / 2,
};

export const ROOMS = [
  {
    id: 'living',
    name: 'Living Room & Foyer',
    shortName: 'Living Room',
    wing: 'public',
    x0: 0.30,
    x1: 3.45,
    y0: 0.20,
    y1: 4.80,
    color: '#d9e8dc',
    floorType: 'tile_warm',
    notes: 'Open 14.49 m² living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC.',
  },
  {
    id: 'staircase',
    name: 'Staircase Hall (To Terrace)',
    shortName: 'Stairs (To Terrace)',
    wing: 'public',
    x0: 0.30,
    x1: 3.45,
    y0: 4.80,
    y1: 8.05,
    areaOverrideSqM: 8.86,
    color: '#ebe4d6',
    floorType: 'tile_warm',
    notes: 'Plan 1 uses a compact 1.56 m diameter spiral stair at the east side of the hall, rising directly to the terrace and leaving the west 0.95 m walkway clear.',
  },
  {
    id: 'common_bath',
    name: 'Sunken Guest Common WC',
    shortName: 'Guest WC (-0.32m)',
    wing: 'public',
    x0: 2.35,
    x1: 3.45,
    y0: 4.80,
    y1: 6.05,
    color: '#cfe9f0',
    floorType: 'tile_bath',
    notes: 'Compact 1.10 × 1.25 m guest WC at the east living-room corner, with floor sunken 0.32 m below plinth level and a step-down inside D7.',
  },
  {
    id: 'dining',
    name: 'Dining Area (Open Plan)',
    shortName: 'Dining',
    wing: 'public',
    x0: 0.30,
    x1: 3.45,
    y0: 8.05,
    y1: 11.25,
    color: '#e5ead8',
    floorType: 'tile_warm',
    notes: 'Bright dining zone with compact extendable six-seat table and wide east window W2; opens directly west into the Kitchen via D_KITCH and north into Bedroom 3 via D5.',
  },
  {
    id: 'kitchen',
    name: 'U-രൂപത്തിലുള്ള തുറന്ന അടുക്കള',
    shortName: 'അടുക്കള',
    wing: 'public',
    x0: -3.45,
    x1: 0.15,
    y0: 9.0334,
    y1: 12.40,
    color: '#f2e1d5',
    floorType: 'tile_slate',
    notes: 'പടിഞ്ഞാറൻ വിങ്ങിലെ U-രൂപ അടുക്കള. ഹോബ്–ചിമ്മിനി കൗണ്ടർ, W7 ജനലിനടിയിലെ സിങ്ക് കൗണ്ടർ, തയ്യാറാക്കൽ/പച്ചക്കറി ബോർഡ് കൗണ്ടർ എന്നീ മൂന്ന് ഭാഗങ്ങളും ഫ്രിഡ്ജും വേർതിരിച്ച് നീക്കാം. ഡൈനിംഗിൽ നിന്ന് D_KITCH വഴിയും വടക്കുപടിഞ്ഞാറ് D8 വഴിയും ലോൺട്രിയിലേക്ക് പ്രവേശനം.',
  },
  {
    id: 'bedroom_1',
    name: 'Bedroom 1',
    shortName: 'Bedroom 1',
    wing: 'private',
    x0: -3.45,
    x1: 0.15,
    y0: 0.20,
    y1: 3.5667,
    color: '#dde5f0',
    floorType: 'wood',
    notes: 'Bedroom 1; same planned floor area as Bedroom 2.',
  },
  {
    id: 'bath_1',
    name: 'Bedroom 1 Ensuite (Bath 1)',
    shortName: 'Bath 1 (Bed 1)',
    wing: 'private',
    x0: -3.45,
    x1: -1.70,
    y0: 3.6667,
    y1: 5.4667,
    color: '#d4ebf2',
    floorType: 'tile_bath',
    notes: 'Ensuite to Bedroom 1; clear dimensions and net area are listed in the schedule after the 10-inch walls.',
  },
  {
    id: 'bath_2',
    name: 'Bedroom 2 Ensuite (Bath 2)',
    shortName: 'Bath 2 (Bed 2)',
    wing: 'private',
    x0: -1.60,
    x1: 0.15,
    y0: 3.6667,
    y1: 5.4667,
    color: '#d4ebf2',
    floorType: 'tile_bath',
    notes: 'Ensuite to Bedroom 2. Provide a mechanical exhaust duct to roof level; clear dimensions include the 10-inch wall allowance.',
  },
  {
    id: 'bedroom_2',
    name: 'Bedroom 2',
    shortName: 'Bedroom 2',
    wing: 'private',
    x0: -3.45,
    x1: 0.15,
    y0: 5.5667,
    y1: 8.9334,
    color: '#e2ecdf',
    floorType: 'wood_light',
    notes: 'Bedroom 2; same planned floor area as Bedroom 1.',
  },
  {
    id: 'kids_room',
    name: 'Bedroom 3',
    shortName: 'Bedroom 3',
    wing: 'private',
    x0: 0.30,
    x1: 3.45,
    y0: 11.25,
    y1: 14.30,
    color: '#eae0f0',
    floorType: 'wood_light',
    notes: 'North-east Bedroom 3 entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall. Clear dimensions are listed in the schedule.',
  },
  {
    id: 'bath_3',
    name: 'Bedroom 3 Ensuite (Bath 3)',
    shortName: 'Bath 3 (Bed 3)',
    wing: 'private',
    x0: -1.60,
    x1: 0.15,
    y0: 12.50,
    y1: 14.30,
    color: '#d4ebf2',
    floorType: 'tile_bath',
    notes: 'Ensuite to Bedroom 3, positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8. Clear dimensions are listed in the schedule.',
  },
  {
    id: 'laundry_storage',
    name: 'Laundry & Storage Room',
    shortName: 'Laundry / Store',
    wing: 'private',
    x0: -3.45,
    x1: -1.70,
    y0: 12.50,
    y1: 14.30,
    color: '#efe7d6',
    floorType: 'tile_slate',
    notes: 'North-west Laundry & Storage directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard. Clear dimensions are listed in the schedule.',
  },
];

export const PORCH = {
  id: 'porch',
  name: 'Front Sit-Out Porch',
  shortName: 'Sit-Out Porch',
  x0: 0.15,
  x1: 3.65,
  y0: -1.60,
  y1: 0.0,
  color: '#e8dfd1',
};

export const TERRACE_OPENING = {
  x0: 1.25,
  x1: 3.45,
  y0: 4.80,
  y1: 7.90,
};

export const SPIRAL_STAIR = {
  hx: 2.35,
  hy: 7.03,
  radiusM: 0.78,
  openingHalfM: 0.88,
  treadCount: 17,
};

// Wall segments in house-local coordinates (each rect: x0, y0, x1, y1, height?)
// Openings (doors/windows) are cut automatically from wall segments by the builders.
export const WALLS = [
  // Exterior walls
  { id: 'ext_south', x0: -3.65, y0: 0.00, x1: 3.65, y1: 0.20, exterior: true },
  { id: 'ext_north', x0: -3.65, y0: 14.30, x1: 3.65, y1: 14.50, exterior: true },
  { id: 'ext_west', x0: -3.65, y0: 0.20, x1: -3.45, y1: 14.30, exterior: true },
  { id: 'ext_east', x0: 3.45, y0: 0.20, x1: 3.65, y1: 14.30, exterior: true },
  // Central Spine wall (runs full length to enclose Bedroom 3 from Kitchen and Bath 3)
  { id: 'spine_south', x0: 0.15, y0: 0.20, x1: 0.30, y1: 14.30, exterior: false },
  // Private Wing Horizontal Partitions
  { id: 'part_mb_bath1', x0: -3.45, y0: 3.5590, x1: 0.15, y1: 3.6590, exterior: false },
  { id: 'part_bath1_bed2', x0: -3.45, y0: 5.4590, x1: 0.15, y1: 5.5590, exterior: false },
  { id: 'part_bed2_bed3', x0: -3.45, y0: 8.9410, x1: 0.15, y1: 9.0410, exterior: false },
  { id: 'part_bed3_service', x0: -3.45, y0: 12.4230, x1: 0.15, y1: 12.5230, exterior: false },
  // Paired ensuite baths after Bedroom 1; Laundry (west) and Bath 3 (east) behind Kitchen
  { id: 'part_bath1_bath2', x0: -1.699, y0: 3.6667, x1: -1.599, y1: 5.4667, exterior: false },
  { id: 'part_bath3_laundry', x0: -1.699, y0: 12.50, x1: -1.599, y1: 14.30, exterior: false },
  // Built-in timber library partition wall between living seating and stair flight 1, leaving a clear 0.95 m west passage
  { id: 'screen_liv_din', x0: 1.25, y0: 4.68, x1: 2.35, y1: 4.78, exterior: false, height: 2.55 },
  { id: 'screen_return', x0: 1.25, y0: 4.46, x1: 1.33, y1: 4.78, exterior: false, height: 2.55 },
  { id: 'screen_wc_return', x0: 2.27, y0: 4.46, x1: 2.35, y1: 4.78, exterior: false, height: 2.55 },
  // Partition wall between Dining and North-East Bedroom 3
  { id: 'part_din_bed3', x0: 0.30, y0: 11.20, x1: 3.45, y1: 11.30, exterior: false },
  // Under-stair common WC enclosure beneath the upper east stair flight (y = 4.80..6.05)
  { id: 'cbath_west', x0: 2.25, y0: 4.80, x1: 2.35, y1: 6.05, exterior: false, height: 2.20 },
  { id: 'cbath_south', x0: 2.35, y0: 4.68, x1: 3.45, y1: 4.80, exterior: false, height: 2.55 },
  { id: 'cbath_north', x0: 2.35, y0: 6.05, x1: 3.45, y1: 6.15, exterior: false, height: 2.05 },
];

// Openings along X (horizontal walls, normal along Y) or along Y (vertical walls, normal along X)
export const DOORS = [
  {
    id: 'D1',
    label: 'D1 (Main Double)',
    wallId: 'ext_south',
    orientation: 'H',
    x0: 0.60,
    x1: 2.10,
    y: 0.10,
    thickness: 0.20,
    height: 2.20,
    swingDir: '+y',
    doubleDoor: true,
    hingeEnd: 'start',
  },
  {
    id: 'D2',
    label: 'D2 (Bedroom 1)',
    wallId: 'spine_south',
    orientation: 'V',
    x: 0.225,
    y0: 2.45,
    y1: 3.33,
    thickness: 0.15,
    height: 2.10,
    swingDir: '-x',
    hingeEnd: 'end',
  },
  {
    id: 'D3',
    label: 'D3 (Bath 1)',
    wallId: 'part_mb_bath1',
    orientation: 'H',
    x0: -3.10,
    x1: -2.35,
    y: 3.6167,
    thickness: 0.10,
    height: 2.05,
    swingDir: '+y',
    hingeEnd: 'end',
  },
  {
    id: 'D9',
    label: 'D9 (Bedroom 2)',
    wallId: 'spine_south',
    orientation: 'V',
    x: 0.225,
    y0: 6.15,
    y1: 7.03,
    thickness: 0.15,
    height: 2.10,
    swingDir: '-x',
    hingeEnd: 'start',
  },
  {
    id: 'D10',
    label: 'D10 (Bath 2)',
    wallId: 'part_bath1_bed2',
    orientation: 'H',
    x0: -1.20,
    x1: -0.45,
    y: 5.5167,
    thickness: 0.10,
    height: 2.05,
    swingDir: '+y',
    hingeEnd: 'end',
  },
  {
    id: 'D4',
    label: 'D4 (Bath 3 from Bedroom 3)',
    wallId: 'spine_south',
    orientation: 'V',
    x: 0.225,
    y0: 12.80,
    y1: 13.55,
    thickness: 0.15,
    height: 2.05,
    swingDir: '-x',
    hingeEnd: 'end',
  },
  {
    id: 'D5',
    label: 'D5 (Bedroom 3 from Dining)',
    wallId: 'part_din_bed3',
    orientation: 'H',
    x0: 0.45,
    x1: 1.33,
    y: 11.25,
    thickness: 0.10,
    height: 2.10,
    swingDir: '+y',
    hingeEnd: 'start',
  },
  {
    id: 'D_KITCH',
    label: 'D_KITCH (Dining → Kitchen Entrance)',
    wallId: 'spine_south',
    orientation: 'V',
    x: 0.225,
    y0: 9.25,
    y1: 10.65,
    thickness: 0.15,
    height: 2.35,
    openArch: true,
    swingDir: '-x',
    hingeEnd: 'start',
  },
  {
    id: 'D8',
    label: 'D8 (Kitchen → Laundry / Store)',
    wallId: 'part_bed3_service',
    orientation: 'H',
    x0: -2.65,
    x1: -1.80,
    y: 12.45,
    thickness: 0.10,
    height: 2.10,
    openArch: true,
    swingDir: '+y',
    hingeEnd: 'start',
  },
  {
    id: 'D6',
    label: 'D6 (Laundry to Rear Yard)',
    wallId: 'ext_north',
    orientation: 'H',
    x0: -2.65,
    x1: -1.80,
    y: 14.40,
    thickness: 0.20,
    height: 2.10,
    swingDir: '+y',
    hingeEnd: 'end',
  },
  {
    id: 'D7',
    label: 'D7 (Sunken Guest Common WC)',
    wallId: 'cbath_south',
    orientation: 'H',
    x0: 2.55,
    x1: 3.20,
    y: 4.74,
    thickness: 0.12,
    height: 2.00,
    swingDir: '+y',
    hingeEnd: 'end',
  },
];

export const WINDOWS = [
  { id: 'W1', label: 'W1', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 1.65, y1: 3.55, sill: 0.85, height: 1.35 },
  { id: 'W9', label: 'W9 (Stair Mid-Landing)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 6.75, y1: 7.80, sill: 1.85, height: 1.00 },
  { id: 'W2', label: 'W2', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 8.65, y1: 10.65, sill: 0.85, height: 1.35 },
  { id: 'W3', label: 'W3 (Bedroom 3 East)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 11.95, y1: 13.55, sill: 0.85, height: 1.35 },
  { id: 'W4', label: 'W4 (Bedroom 3 North)', wallId: 'ext_north', orientation: 'H', x0: 1.55, x1: 2.85, y: 14.40, sill: 0.85, height: 1.35 },
  // High-level transfer windows keep bedroom doors private while assisting cross-ventilation.
  { id: 'W12', label: 'W12 (High Vent)', wallId: 'spine_south', orientation: 'V', x: 0.225, y0: 7.12, y1: 7.92, sill: 2.12, height: 0.58 },
  { id: 'W14', label: 'W14 (High Vent)', wallId: 'spine_south', orientation: 'V', x: 0.225, y0: 1.00, y1: 1.80, sill: 2.12, height: 0.58 },
  { id: 'W5', label: 'W5', wallId: 'ext_south', orientation: 'H', x0: -2.40, x1: -0.90, y: 0.10, sill: 0.85, height: 1.35 },
  { id: 'W6', label: 'W6', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 1.25, y1: 2.95, sill: 0.85, height: 1.35 },
  { id: 'W10', label: 'W10', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 6.95, y1: 8.35, sill: 0.85, height: 1.35 },
  { id: 'W7', label: 'W7 (അടുക്കള ജനൽ)', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 10.05, y1: 11.45, sill: 1.00, height: 1.20 },
  { id: 'W8', label: 'W8 (Bath 3)', wallId: 'ext_north', orientation: 'H', x0: -1.25, x1: -0.35, y: 14.40, sill: 1.40, height: 0.70 },
  { id: 'V1', label: 'V1', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 4.70, y1: 5.30, sill: 1.75, height: 0.48 },
  { id: 'V2', label: 'V2 (Laundry Vent)', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 13.05, y1: 13.85, sill: 1.45, height: 0.65 },
  { id: 'W16', label: 'W16 (Sunken Common WC High Window)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 5.05, y1: 5.65, sill: 1.32, height: 0.48 },
];

export function computeAreaStats(planId = 'plan1') {
  const plan = getPlanSpec(planId);
  const roomStats = plan.rooms.map((r) => {
    const w = +(r.x1 - r.x0).toFixed(2);
    const l = +(r.y1 - r.y0).toFixed(2);
    const areaSqM = +(r.areaOverrideSqM !== undefined ? r.areaOverrideSqM : w * l).toFixed(2);
    const areaSqFt = +(areaSqM * 10.76391).toFixed(1);
    return { ...r, widthM: w, lengthM: l, areaSqM, areaSqFt };
  });

  const carpetSqM = +roomStats.reduce((s, r) => s + r.areaSqM, 0).toFixed(2);
  const carpetSqFt = +(carpetSqM * 10.76391).toFixed(1);

  const houseLengthM = plan.houseLengthM || HOUSE.lengthM;
  const mainFootprintSqM = +(HOUSE.widthM * houseLengthM).toFixed(2);
  const mainFootprintSqFt = +(mainFootprintSqM * 10.76391).toFixed(1);

  const porchSqM = +(HOUSE.porchWidthM * HOUSE.porchDepthM).toFixed(2);
  const porchSqFt = +(porchSqM * 10.76391).toFixed(1);

  const totalBuiltSqM = +(mainFootprintSqM + porchSqM).toFixed(2);
  const totalBuiltSqFt = +(totalBuiltSqM * 10.76391).toFixed(1);
  const wallSqM = +plan.wallAreaSqM.toFixed(2);
  const wallSqFt = +(wallSqM * 10.76391).toFixed(1);
  const netIndoorSqM = +(mainFootprintSqM - wallSqM).toFixed(2);
  const netIndoorSqFt = +(netIndoorSqM * 10.76391).toFixed(1);
  const netUsableSqM = +(netIndoorSqM + porchSqM).toFixed(2);
  const netUsableSqFt = +(netUsableSqM * 10.76391).toFixed(1);
  const usedCents = +(totalBuiltSqM / 40.46856).toFixed(3);
  const usedPct = +((totalBuiltSqM / PLOT.areaSqM) * 100).toFixed(1);

  const openSqM = +(PLOT.areaSqM - totalBuiltSqM).toFixed(2);
  const openSqFt = +(openSqM * 10.76391).toFixed(1);
  const openCents = +(PLOT.areaCents - usedCents).toFixed(3);
  const openPct = +(100 - usedPct).toFixed(1);

  return {
    roomStats,
    houseLengthM,
    carpetSqM,
    carpetSqFt,
    mainFootprintSqM,
    mainFootprintSqFt,
    porchSqM,
    porchSqFt,
    totalBuiltSqM,
    totalBuiltSqFt,
    wallThicknessIn: WALL_THICKNESS_IN,
    wallThicknessM: WALL_THICKNESS_M,
    wallSqM,
    wallSqFt,
    netIndoorSqM,
    netIndoorSqFt,
    netUsableSqM,
    netUsableSqFt,
    usedCents,
    usedPct,
    openSqM,
    openSqFt,
    openCents,
    openPct,
  };
}

export function fmtFeetInches(meters) {
  const totalInches = Math.round(meters * 39.3700787);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}' ${inches}"`;
}

export const LAYOUT_STORAGE_KEY = 'homeplan_edits_v8';
const LAYOUT_SCHEMA_VERSION = 19;

function migrateSavedFurniture(items, version) {
  if (version >= 9) return items.map((it) => ({ ...it }));
  const shifts = {
    f_mbath_wc: { hy: -1.00, name: 'Bath 1 WC' },
    f_mbath_sink: { hx: -0.22, hy: -0.98, name: 'Bath 1 Vanity Sink' },
    f_bath2_wc: { hx: 0.07, hy: -0.87, name: 'Bath 2 WC' },
    f_bath2_sink: { hx: -0.05, hy: -0.84, name: 'Bath 2 Vanity Sink' },
    f_bed2_bed: { hy: -0.30 },
    f_bed2_wardrobe: { hy: -0.30 },
    f_bed2_desk: { hy: -0.40 },
    f_bath3_wc: { hy: 0.21 },
    f_bath3_sink: { hy: 0.21 },
    f_laundry_set: { hy: -0.17 },
    f_master_bed: { name: 'Bedroom 1 Queen Bed (75"×60")' },
    f_master_desk: { name: 'Bedroom 1 Study Desk' },
    f_master_wardrobe: { name: 'Bedroom 1 Wardrobe' },
    f_kids_bunk1: { name: 'Bedroom 3 Queen Bed (75"×60")' },
    f_kids_desk1: { name: 'Bedroom 3 Study Desk 1' },
    f_kids_desk2: { name: 'Bedroom 3 Study Desk 2' },
  };
  const isLegacyPosition = {
    f_mbath_wc: (it) => it.hy > 5.0,
    f_mbath_sink: (it) => it.hy > 5.0,
    f_bath2_wc: (it) => it.hy > 5.0,
    f_bath2_sink: (it) => it.hy > 5.0,
    f_bed2_bed: (it) => it.hy > 7.4,
    f_bed2_wardrobe: (it) => it.hy > 8.7,
    f_bed2_desk: (it) => it.hy > 7.5,
    f_bath3_wc: (it) => it.hy < 9.85,
    f_bath3_sink: (it) => it.hy < 9.85,
    f_laundry_set: (it) => it.hy > 10.0,
  };
  return items.map((it) => {
    const shift = shifts[it.id];
    if (!shift) return { ...it };
    const move = isLegacyPosition[it.id]?.(it) ?? true;
    return {
      ...it,
      ...(move && Number.isFinite(shift.hx) ? { hx: +(it.hx + shift.hx).toFixed(2) } : {}),
      ...(move && Number.isFinite(shift.hy) ? { hy: +(it.hy + shift.hy).toFixed(2) } : {}),
      ...(shift.name ? { name: shift.name } : {}),
    };
  });
}

export const DEFAULT_HOUSE_PLACEMENT = {
  xOffsetM: 0.0,
  yOffsetM: HOUSE.yOffsetM,
};

export const DEFAULT_ARCHITECTURE = {
  stair: { hx: 2.35, hy: 6.45 },
  commonBath: { hx: 2.90, hy: 5.425 },
};

export const PLAN3_ARCHITECTURE = {
  stair: { hx: 2.25, hy: 8.15 },
  commonBath: { hx: 2.90, hy: 11.775 },
};

export const PLAN3_COMMON_BATH_RECT = { x0: 2.35, x1: 3.45, y0: 11.15, y1: 12.40 };

export function getArchitectureDefaults(planId = 'plan1') {
  return {
    ...structuredClone(DEFAULT_ARCHITECTURE),
    ...(planId === 'plan3' ? structuredClone(PLAN3_ARCHITECTURE) : {}),
  };
}

export function getPlotHalfWidthAtY(py) {
  const t = Math.max(0, Math.min(1, py / PLOT.depthM));
  return (PLOT.frontSouthM + (PLOT.backNorthM - PLOT.frontSouthM) * t) / 2;
}

export const DEFAULT_FURNITURE = [
  { id: 'f_kitchen_hob', type: 'kitchen_hob', name: 'ഹോബ് കൗണ്ടറും ചിമ്മിനിയും', hx: -2.075, hy: 9.36, w: 2.70, d: 0.60, rotDeg: 0, hobOffsetX: 0.075, hobOffsetY: 0, hoodSide: 'south' },
  { id: 'f_kitchen_sink', type: 'kitchen_sink', name: 'സിങ്ക് കൗണ്ടർ', hx: -3.125, hy: 10.595, w: 0.60, d: 1.87, rotDeg: 0, sinkOffsetX: 0, sinkOffsetY: 0.225, wallSide: 'west' },
  { id: 'f_kitchen_prep', type: 'kitchen_prep', name: 'തയ്യാറാക്കൽ കൗണ്ടറും പച്ചക്കറി ബോർഡും', hx: -1.55, hy: 12.08, w: 1.65, d: 0.60, rotDeg: 0, boardOffsetX: 0, boardOffsetY: 0, wallSide: 'north' },
  { id: 'f_fridge', type: 'fridge', name: 'അടുക്കള ഫ്രിഡ്ജ്', hx: -0.26, hy: 11.88, w: 0.72, d: 0.74, rotDeg: 0 },
  { id: 'f_dining_6', type: 'dining_set_6', name: 'Extendable 4-to-6-Seater Table', hx: 2.00, hy: 9.55, w: 0.90, d: 1.40, rotDeg: 0 },
  { id: 'f_living_rug', type: 'rug', name: 'Living Area Rug', hx: 2.28, hy: 2.75, w: 1.68, d: 2.15, rotDeg: 0 },
  { id: 'f_sectional', type: 'sofa3', name: 'Living Three-Seater Sofa', hx: 3.00, hy: 2.60, w: 1.96, d: 0.84, rotDeg: 90 },
  { id: 'f_single_seat', type: 'lounge_chair', name: 'Living Accent Lounge Chair', hx: 1.85, hy: 3.76, w: 0.58, d: 0.62, rotDeg: 0 },
  { id: 'f_coffee_tbl', type: 'coffee_table', name: 'Living Coffee Table', hx: 1.98, hy: 2.60, w: 0.56, d: 0.78, rotDeg: 0 },
  { id: 'f_library', type: 'bookcase', name: 'Timber Partition Book Library', hx: 1.80, hy: 4.57, w: 0.92, d: 0.22, rotDeg: 180 },
  { id: 'f_desktop', type: 'desktop_desk', name: 'Living Desktop Workstation', hx: 3.17, hy: 0.72, w: 0.90, d: 0.52, rotDeg: 90 },
  { id: 'f_cbath_wc', type: 'indian_wc', name: 'Common Indian Squat WC', hx: 2.74, hy: 5.60, w: 0.58, d: 0.78, rotDeg: 0 },
  { id: 'f_cbath_tap', type: 'tap', name: 'Common WC Tap', hx: 2.74, hy: 6.00, w: 0.12, d: 0.12, rotDeg: 0 },
  { id: 'f_porch_ch1', type: 'lounge_chair', name: 'Porch Lounge Chair 1', hx: 2.50, hy: -0.78, w: 0.58, d: 0.62, rotDeg: 0 },
  { id: 'f_porch_ch2', type: 'lounge_chair', name: 'Porch Lounge Chair 2', hx: 3.20, hy: -0.78, w: 0.58, d: 0.62, rotDeg: 0 },
  // Bedroom 1 (South-West; same floor area as Bedrooms 2 and 3)
  { id: 'f_master_bed', type: 'queen_bed', name: 'Bedroom 1 Queen Bed (75"×60")', hx: -2.40, hy: 2.05, w: 2.05, d: 1.62, rotDeg: 0 },
  { id: 'f_master_desk', type: 'desk', name: 'Bedroom 1 Study Desk', hx: -0.20, hy: 2.15, w: 0.60, d: 0.84, rotDeg: 0 },
  { id: 'f_master_wardrobe', type: 'wardrobe', name: 'Bedroom 1 Wardrobe', hx: -0.45, hy: 0.58, w: 1.07, d: 0.64, rotDeg: 0 },
  // Bath 1 (west) and Bath 2 (east) are paired between Bedrooms 1 and 2.
  { id: 'f_mbath_wc', type: 'wc', name: 'Bath 1 WC', hx: -3.02, hy: 4.58, w: 0.78, d: 0.60, rotDeg: 0 },
  { id: 'f_mbath_sink', type: 'sink', name: 'Bath 1 Vanity Sink', hx: -2.12, hy: 4.58, w: 0.58, d: 0.62, rotDeg: 0 },
  { id: 'f_bath2_wc', type: 'wc', name: 'Bath 2 WC', hx: -0.45, hy: 4.58, w: 0.76, d: 0.58, rotDeg: 0 },
  { id: 'f_bath2_sink', type: 'sink', name: 'Bath 2 Vanity Sink', hx: -1.21, hy: 4.58, w: 0.54, d: 0.60, rotDeg: 0 },
  // Bedroom 2 (hx -3.45..0.15, hy 6.05..9.20)
  { id: 'f_bed2_bed', type: 'queen_bed', name: 'Bedroom 2 Queen Bed (75"×60")', hx: -2.40, hy: 7.25, w: 2.05, d: 1.62, rotDeg: 0 },
  { id: 'f_bed2_wardrobe', type: 'wardrobe', name: 'Bedroom 2 Wardrobe', hx: -0.45, hy: 8.55, w: 1.05, d: 0.62, rotDeg: 180 },
  { id: 'f_bed2_desk', type: 'desk', name: 'Bedroom 2 Study Desk', hx: -0.20, hy: 7.25, w: 0.60, d: 0.84, rotDeg: 0 },
  // Bedroom 3 (North-East, entered from Dining via D5; ensuite Bath 3 via D4; Laundry & Bath 3 in rear band)
  { id: 'f_kids_bunk1', type: 'queen_bed', name: 'Bedroom 3 Queen Bed (75"×60")', hx: 2.40, hy: 12.25, w: 2.05, d: 1.62, rotDeg: 180, colorKey: 'kidsBlanket1' },
  { id: 'f_kids_desk1', type: 'desk', name: 'Bedroom 3 Study Desk', hx: 2.45, hy: 13.98, w: 0.60, d: 0.84, rotDeg: -90 },
  { id: 'f_kids_ward1', type: 'wardrobe', name: 'Bedroom 3 Wardrobe', hx: 0.90, hy: 13.98, w: 1.05, d: 0.60, rotDeg: 0 },
  { id: 'f_bath3_wc', type: 'wc', name: 'Bath 3 WC', hx: -1.18, hy: 13.85, w: 0.76, d: 0.58, rotDeg: 0 },
  { id: 'f_bath3_sink', type: 'sink', name: 'Bath 3 Vanity Sink', hx: -1.28, hy: 13.05, w: 0.54, d: 0.60, rotDeg: 180 },
  { id: 'f_laundry_set', type: 'laundry_set', name: 'Washer & Tall Storage (Kitchen Access)', hx: -3.09, hy: 13.40, w: 1.44, d: 0.68, rotDeg: 90 },
];

export const FURNITURE_CATALOG = [
  { type: 'sectional_sofa', name: 'Sectional Sofa (L-Shape)', w: 2.28, d: 3.34 },
  { type: 'sofa3', name: '3-Seater Sofa', w: 2.00, d: 0.84 },
  { type: 'lounge_chair', name: 'Lounge Chair', w: 0.58, d: 0.62 },
  { type: 'coffee_table', name: 'Coffee Table', w: 0.80, d: 1.00 },
  { type: 'queen_bed', name: 'Queen Bed (75"×60")', w: 2.05, d: 1.62 },
  { type: 'desk', name: 'Study Desk + Chair', w: 0.60, d: 0.84 },
  { type: 'wardrobe', name: 'Wardrobe', w: 0.95, d: 0.60 },
  { type: 'kitchen_bar', name: 'പ്രാതൽ കൗണ്ടറും ഇരിപ്പിടങ്ങളും', w: 1.32, d: 0.58 },
  { type: 'dining_set_6', name: 'Compact Extendable Dining Table (6 Seats)', w: 0.90, d: 1.70 },
  { type: 'fridge', name: 'ഇരട്ടവാതിൽ ഫ്രിഡ്ജ്', w: 0.72, d: 0.74 },
  { type: 'kitchen_hob', name: 'ഹോബ് കൗണ്ടറും ചിമ്മിനിയും', w: 0.60, d: 2.30, hobOffsetX: 0, hobOffsetY: 0.05, hoodSide: 'west' },
  { type: 'kitchen_sink', name: 'സിങ്ക് കൗണ്ടർ', w: 0.60, d: 1.50, sinkOffsetX: 0, sinkOffsetY: -0.10, wallSide: 'east' },
  { type: 'kitchen_prep', name: 'തയ്യാറാക്കൽ കൗണ്ടറും പച്ചക്കറി ബോർഡും', w: 2.25, d: 0.60, boardOffsetX: -0.525, boardOffsetY: 0, wallSide: 'north' },
  { type: 'kitchen_l', name: 'L-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ', w: 1.92, d: 2.66 },
  { type: 'laundry_set', name: 'Washing Machine + Rack', w: 1.44, d: 0.68 },
  { type: 'plant', name: 'Potted Plant', w: 0.48, d: 0.48 },
  { type: 'bookcase', name: 'Timber Book Library', w: 1.25, d: 0.22 },
  { type: 'desktop_desk', name: 'Desktop Computer Workstation', w: 0.80, d: 0.52 },
];

// ==================== PLAN 2: EQUAL 130.6 SQ.FT BEDROOMS + NORTH-EAST OPEN KITCHEN ====================
const ROOMS_PLAN2_OVERRIDES = {
  living: {
    notes: 'Open living room and foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the sunken guest WC.',
  },
  common_bath: {
    name: 'Sunken Guest Common WC',
    shortName: 'Guest WC (-0.32m)',
    notes: 'Compact 1.10 × 1.25 m guest WC in the living-room corner, with floor sunken 0.32 m below plinth level (step down inside D7).',
  },
  staircase: {
    notes: 'Plan 2 uses the compact 1.56 m diameter spiral stair to the terrace. It stays north of the sunken corner WC and leaves the west 0.95 m walking route clear.',
  },
  dining: {
    x0: 0.30,
    x1: 3.45,
    y0: 8.05,
    y1: 11.25,
    notes: 'Bright dining zone with extendable six-seat table and wide east window W2; open to the NE Kitchen with a full-width ceiling curtain track.',
  },
  kitchen: {
    x0: 0.30,
    x1: 3.45,
    y0: 11.25,
    y1: 14.30,
    notes: 'വടക്കുകിഴക്കൻ U-രൂപ തുറന്ന അടുക്കള. ഇടത് ഹോബ്–ചിമ്മിനി കൗണ്ടർ, വലത് ജനലിനടിയിലെ സിങ്ക് കൗണ്ടർ, വടക്കൻ തയ്യാറാക്കൽ/പച്ചക്കറി ബോർഡ് കൗണ്ടർ, പ്രവേശനത്തിനരികിലെ ഫ്രിഡ്ജ് എന്നിവ പ്രത്യേകം നീക്കാവുന്നതാണ്. വടക്കുപടിഞ്ഞാറൻ തുറപ്പിലൂടെ ലോൺട്രിയിലേക്കുള്ള വഴി തുറന്നിരിക്കും. ഭിത്തി കനം കുറച്ചുള്ള ഉള്ളളവുകൾ പട്ടികയിൽ കാണാം.',
  },
  kids_room: {
    x0: -3.45,
    x1: 0.15,
    y0: 9.0334,
    y1: 12.423,
    notes: 'Bedroom 3 in the west private wing, sized to match Bedrooms 1 and 2; directly followed by Bath 3 and Laundry/Storage.',
  },
  bath_3: {
    x0: -3.45,
    x1: -1.70,
    y0: 12.523,
    y1: 14.30,
    notes: 'Ensuite Bath 3 at the NW corner, matching Baths 1 and 2 in clear internal size, with rear window W8 and west ventilator V2.',
  },
  laundry_storage: {
    x0: -1.60,
    x1: 0.15,
    y0: 12.523,
    y1: 14.30,
    notes: 'Laundry & Storage beside Bath 3; opens directly into the NE Kitchen and exits to the rear yard via D6.',
  },
};

export const ROOMS_PLAN2 = ROOMS.map((r) => (ROOMS_PLAN2_OVERRIDES[r.id] ? { ...r, ...ROOMS_PLAN2_OVERRIDES[r.id] } : r));

export const WALLS_PLAN2 = WALLS
  .filter((w) => w.id !== 'part_din_bed3')
  .map((w) => (w.id === 'spine_south' ? { ...w, y1: 12.40 } : w))
  .concat([{ id: 'curtain_dining_kitchen', x0: 0.30, y0: 11.20, x1: 3.45, y1: 11.30, exterior: false, height: 2.55, curtain: true }]);

const DOORS_PLAN2_REPLACE = {
  D4: { id: 'D4', label: 'D4 (Bath 3)', wallId: 'part_bed3_service', orientation: 'H', x0: -3.10, x1: -2.35, y: 12.45, thickness: 0.10, height: 2.05, swingDir: '+y', hingeEnd: 'start' },
  D5: { id: 'D5', label: 'D5 (Bedroom 3)', wallId: 'spine_south', orientation: 'V', x: 0.225, y0: 9.25, y1: 10.13, thickness: 0.15, height: 2.10, swingDir: '-x', hingeEnd: 'start' },
  D6: { id: 'D6', label: 'D6 (Laundry to Rear Yard)', wallId: 'ext_north', orientation: 'H', x0: -1.50, x1: -0.60, y: 14.40, thickness: 0.20, height: 2.10, swingDir: '+y', hingeEnd: 'start' },
};

export const DOORS_PLAN2 = DOORS
  .filter((d) => !['D_KITCH', 'D8'].includes(d.id))
  .map((d) => DOORS_PLAN2_REPLACE[d.id] || d);

const WINDOWS_PLAN2_REPLACE = {
  W3: { id: 'W3', label: 'W3 (അടുക്കള ജാലകം)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 12.25, y1: 13.65, sill: 1.05, height: 1.15 },
  W4: { id: 'W4', label: 'W4 (അടുക്കള ജനൽ)', wallId: 'ext_north', orientation: 'H', x0: 1.85, x1: 3.05, y: 14.40, sill: 1.05, height: 1.15 },
  W7: { id: 'W7', label: 'W7 (Bedroom 3)', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 9.85, y1: 11.45, sill: 0.85, height: 1.35 },
  W8: { id: 'W8', label: 'W8 (Bath 3)', wallId: 'ext_north', orientation: 'H', x0: -3.20, x1: -1.90, y: 14.40, sill: 1.35, height: 0.85 },
  V2: { id: 'V2', label: 'V2 (Bath 3 Vent)', wallId: 'ext_west', orientation: 'V', x: -3.55, y0: 13.3167, y1: 13.9167, sill: 1.75, height: 0.48 },
};

export const WINDOWS_PLAN2 = WINDOWS
  .map((w) => WINDOWS_PLAN2_REPLACE[w.id] || w)
  .concat([
    { id: 'W11', label: 'W11 (അടുക്കള ജനൽ)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 11.15, y1: 12.20, sill: 0.90, height: 1.35 },
    { id: 'W13', label: 'W13 (High Vent)', wallId: 'spine_south', orientation: 'V', x: 0.225, y0: 10.22, y1: 11.02, sill: 2.12, height: 0.58 },
    { id: 'W15', label: 'W15 (Laundry)', wallId: 'ext_north', orientation: 'H', x0: -0.35, x1: 0.10, y: 14.40, sill: 1.05, height: 1.15 },
  ]);

const FURNITURE_PLAN2_REPLACE = {
  f_kitchen_hob: { id: 'f_kitchen_hob', type: 'kitchen_hob', name: 'ഹോബ് കൗണ്ടറും ചിമ്മിനിയും', hx: 0.60, hy: 12.55, w: 0.60, d: 2.30, rotDeg: 0, hobOffsetX: 0, hobOffsetY: 0.05, hoodSide: 'west' },
  f_kitchen_sink: { id: 'f_kitchen_sink', type: 'kitchen_sink', name: 'സിങ്ക് കൗണ്ടർ', hx: 3.15, hy: 12.95, w: 0.60, d: 1.50, rotDeg: 0, sinkOffsetX: 0, sinkOffsetY: -0.10, wallSide: 'east' },
  f_kitchen_prep: { id: 'f_kitchen_prep', type: 'kitchen_prep', name: 'തയ്യാറാക്കൽ കൗണ്ടറും പച്ചക്കറി ബോർഡും', hx: 2.325, hy: 14.00, w: 2.25, d: 0.60, rotDeg: 0, boardOffsetX: -0.525, boardOffsetY: 0, wallSide: 'north' },
  f_fridge: { id: 'f_fridge', type: 'fridge', name: 'അടുക്കള ഫ്രിഡ്ജ്', hx: 1.70, hy: 11.70, w: 0.72, d: 0.74, rotDeg: 0 },
  f_kids_bunk1: { id: 'f_kids_bunk1', type: 'queen_bed', name: 'Bedroom 3 Queen Bed (75"×60")', hx: -2.40, hy: 10.92, w: 2.05, d: 1.62, rotDeg: 0, colorKey: 'kidsBlanket1' },
  f_kids_desk1: { id: 'f_kids_desk1', type: 'desk', name: 'Bedroom 3 Study Desk 1', hx: -0.20, hy: 11.80, w: 0.60, d: 0.84, rotDeg: 0 },
  f_kids_ward1: { id: 'f_kids_ward1', type: 'wardrobe', name: 'Bedroom 3 Wardrobe', hx: -2.80, hy: 9.50, w: 1.05, d: 0.60, rotDeg: 180 },
  f_bath3_wc: { id: 'f_bath3_wc', type: 'wc', name: 'Bath 3 WC', hx: -3.04, hy: 13.40, w: 0.76, d: 0.58, rotDeg: 0 },
  f_bath3_sink: { id: 'f_bath3_sink', type: 'sink', name: 'Bath 3 Vanity Sink', hx: -2.04, hy: 13.40, w: 0.54, d: 0.60, rotDeg: 0 },
  f_laundry_set: { id: 'f_laundry_set', type: 'laundry_set', name: 'Washer & Tall Storage (Kitchen Access)', hx: -0.72, hy: 12.90, w: 1.44, d: 0.68, rotDeg: 0 },
};

export const DEFAULT_FURNITURE_PLAN2 = DEFAULT_FURNITURE
  .map((it) => FURNITURE_PLAN2_REPLACE[it.id] || { ...it })
  .concat([{ id: 'f_kids_desk2', type: 'desk', name: 'Bedroom 3 Study Desk 2', hx: -0.20, hy: 10.75, w: 0.60, d: 0.84, rotDeg: 0 }]);

// ==================== PLAN 3: DUPLICATE OF PLAN 1 AS COMPACT 2-BEDROOM RECTANGLE ====================
const PLAN3_REMOVED_ROOMS = new Set(['kids_room', 'bath_3', 'laundry_storage']);

const ROOMS_PLAN3_OVERRIDES = {
  staircase: {
    name: 'Stair Hall (To First Floor)',
    shortName: 'Stair Hall',
    areaOverrideSqM: 10.24,
    notes: 'Open stair hall at the south-east dining entrance; the 1.80 m spiral stair rises only to the first-floor hall. Its 2.10 m square opening is through the first-floor slab only; the roof slab stays solid.',
  },
  common_bath: {
    x0: PLAN3_COMMON_BATH_RECT.x0,
    x1: PLAN3_COMMON_BATH_RECT.x1,
    y0: PLAN3_COMMON_BATH_RECT.y0,
    y1: PLAN3_COMMON_BATH_RECT.y1,
    notes: 'Compact sunken guest WC in the north-east dining corner, with a discreet entrance from the dining area and a high vent to the east. Floor drops 0.32 m inside D7.',
  },
  dining: {
    x0: 0.30,
    x1: 3.45,
    y0: 8.05,
    y1: 12.40,
    areaOverrideSqM: 12.33,
    floorRects: [
      { x0: 0.30, x1: 3.45, y0: 8.05, y1: 11.15 },
      { x0: 0.30, x1: 2.35, y0: 11.15, y1: 12.40 },
    ],
    notes: 'Open dining area shares the south-east entrance corner with the spiral stair and retains a bright north window bay. A compact sunken guest WC occupies the north-east corner; there is no partition between dining and kitchen.',
  },
  kitchen: {
    notes: 'പടിഞ്ഞാറൻ വിങ്ങിലെ U-രൂപ അടുക്കള. ഹോബ്–ചിമ്മിനി കൗണ്ടർ, W7 ജനലിനടിയിലെ സിങ്ക് കൗണ്ടർ, തയ്യാറാക്കൽ/പച്ചക്കറി ബോർഡ് കൗണ്ടർ എന്നീ മൂന്ന് ഭാഗങ്ങളും ഫ്രിഡ്ജും വേർതിരിച്ച് നീക്കാം. ഡൈനിംഗിൽ നിന്ന് D_KITCH വഴിയും വടക്കുപടിഞ്ഞാറ് D6 വഴി പിൻവശത്തെ മുറ്റത്തേക്കും പ്രവേശനം.',
  },
};

export const ROOMS_PLAN3 = ROOMS
  .filter((r) => !PLAN3_REMOVED_ROOMS.has(r.id))
  .map((r) => (ROOMS_PLAN3_OVERRIDES[r.id] ? { ...r, ...ROOMS_PLAN3_OVERRIDES[r.id] } : r));

const WALLS_PLAN3_REMOVED = new Set(['part_bed3_service', 'part_bath3_laundry', 'part_din_bed3', 'cbath_north']);
const WALLS_PLAN3_REPLACE = {
  ext_north: { id: 'ext_north', x0: -3.65, y0: 12.40, x1: 3.65, y1: 12.60, exterior: true },
  ext_west: { id: 'ext_west', x0: -3.65, y0: 0.20, x1: -3.45, y1: 12.40, exterior: true },
  ext_east: { id: 'ext_east', x0: 3.45, y0: 0.20, x1: 3.65, y1: 12.40, exterior: true },
  spine_south: { id: 'spine_south', x0: 0.15, y0: 0.20, x1: 0.30, y1: 12.40, exterior: false },
  cbath_west: { id: 'cbath_west', x0: 2.25, y0: 11.15, x1: 2.35, y1: 12.40, exterior: false, height: 2.20 },
  cbath_south: { id: 'cbath_south', x0: 2.35, y0: 11.03, x1: 3.45, y1: 11.15, exterior: false, height: 2.55 },
};

export const WALLS_PLAN3 = WALLS
  .filter((w) => !WALLS_PLAN3_REMOVED.has(w.id))
  .map((w) => WALLS_PLAN3_REPLACE[w.id] || w);

const DOORS_PLAN3_REMOVED = new Set(['D4', 'D5', 'D8']);
const DOORS_PLAN3_REPLACE = {
  D6: {
    id: 'D6',
    label: 'D6 (Kitchen to Rear Yard)',
    wallId: 'ext_north',
    orientation: 'H',
    x0: -3.28,
    x1: -2.43,
    y: 12.50,
    thickness: 0.20,
    height: 2.10,
    swingDir: '+y',
    hingeEnd: 'end',
  },
  D7: {
    id: 'D7',
    label: 'D7 (Dining to Sunken Guest WC)',
    wallId: 'cbath_west',
    orientation: 'V',
    x: 2.30,
    y0: 11.48,
    y1: 12.13,
    thickness: 0.12,
    height: 2.00,
    swingDir: '-x',
    hingeEnd: 'end',
  },
};

export const DOORS_PLAN3 = DOORS
  .filter((d) => !DOORS_PLAN3_REMOVED.has(d.id))
  .map((d) => DOORS_PLAN3_REPLACE[d.id] || d);

const WINDOWS_PLAN3_REMOVED = new Set(['W3', 'V2']);
const WINDOWS_PLAN3_REPLACE = {
  W2: { id: 'W2', label: 'W2 (Dining East)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 9.00, y1: 10.85, sill: 0.85, height: 1.35 },
  W4: { id: 'W4', label: 'W4 (Dining North)', wallId: 'ext_north', orientation: 'H', x0: 0.65, x1: 2.05, y: 12.50, sill: 0.85, height: 1.35 },
  W8: { id: 'W8', label: 'W8 (അടുക്കള വടക്ക്)', wallId: 'ext_north', orientation: 'H', x0: -2.15, x1: -0.95, y: 12.50, sill: 1.05, height: 1.15 },
  W16: { id: 'W16', label: 'W16 (Guest WC High Vent)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 11.55, y1: 12.15, sill: 1.32, height: 0.48 },
};

export const WINDOWS_PLAN3 = WINDOWS
  .filter((w) => !WINDOWS_PLAN3_REMOVED.has(w.id))
  .map((w) => WINDOWS_PLAN3_REPLACE[w.id] || w);

const FURNITURE_PLAN3_REMOVED = new Set([
  'f_kids_bunk1',
  'f_kids_desk1',
  'f_kids_ward1',
  'f_bath3_wc',
  'f_bath3_sink',
  'f_laundry_set',
]);
const FURNITURE_PLAN3_REPLACE = {
  f_dining_6: { id: 'f_dining_6', type: 'dining_set_6', name: 'Extendable 6-Seater Dining Table', hx: 2.05, hy: 10.10, w: 1.70, d: 0.95, rotDeg: 0 },
  f_cbath_wc: { id: 'f_cbath_wc', type: 'indian_wc', name: 'Common Indian Squat WC', hx: 2.88, hy: 11.92, w: 0.58, d: 0.78, rotDeg: 0 },
  f_cbath_tap: { id: 'f_cbath_tap', type: 'tap', name: 'Common WC Tap', hx: 2.49, hy: 11.97, w: 0.12, d: 0.12, rotDeg: 0 },
};

export const DEFAULT_FURNITURE_PLAN3 = DEFAULT_FURNITURE
  .filter((it) => !FURNITURE_PLAN3_REMOVED.has(it.id))
  .map((it) => FURNITURE_PLAN3_REPLACE[it.id] || { ...it });

export const ACTIVE_PLAN_STORAGE_KEY = 'homeplan_active_plan';

export const PLANS = {
  plan1: {
    id: 'plan1',
    title: 'Plan 1',
    badge: 'Plan 1 • West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)',
    storageKey: 'homeplan_edits_v8_plan1',
    houseLengthM: 14.50,
    rooms: ROOMS,
    walls: WALLS,
    doors: DOORS,
    windows: WINDOWS,
    defaultFurniture: DEFAULT_FURNITURE,
  },
  plan2: {
    id: 'plan2',
    title: 'Plan 2',
    badge: 'Plan 2 • Equal Bedrooms (130.6 sf) + NE Kitchen (103.4 sf)',
    storageKey: 'homeplan_edits_v8_plan2',
    houseLengthM: 14.50,
    rooms: ROOMS_PLAN2,
    walls: WALLS_PLAN2,
    doors: DOORS_PLAN2,
    windows: WINDOWS_PLAN2,
    defaultFurniture: DEFAULT_FURNITURE_PLAN2,
  },
  plan3: {
    id: 'plan3',
    title: 'Plan 3',
    badge: 'Plan 3 • Ground: 2 Bed / First: 3 Ensuite Beds (7.30 × 12.60 m)',
    storageKey: 'homeplan_edits_v8_plan3',
    houseLengthM: 12.60,
    rooms: ROOMS_PLAN3,
    walls: WALLS_PLAN3,
    doors: DOORS_PLAN3,
    windows: WINDOWS_PLAN3,
    defaultFurniture: DEFAULT_FURNITURE_PLAN3,
  },
};

export function getPlanSpec(planId = 'plan1') {
  const plan = PLANS[planId] || PLANS.plan1;
  if (!plan._wallAdjusted) {
    const wallLengthM = plan.houseLengthM || HOUSE.lengthM;
    const originalWalls = plan.walls;
    const walls = normalizeWallThickness(originalWalls, wallLengthM);
    plan.rooms = alignRoomsToWalls(plan.rooms, originalWalls, walls);
    plan.doors = alignOpeningsToWalls(plan.doors, walls);
    plan.windows = alignOpeningsToWalls(plan.windows, walls);
    plan.walls = walls;
    plan.wallThicknessM = WALL_THICKNESS_M;
    plan.wallAreaSqM = wallFootprintArea(walls, {
      bounds: { x0: -HOUSE.widthM / 2, x1: HOUSE.widthM / 2, y0: 0, y1: wallLengthM },
      exclusions: doorOpeningExclusions(plan.doors),
    });
    plan._wallAdjusted = true;
  }
  return plan;
}

export function getActivePlanId() {
  try {
    const param = new URLSearchParams(window.location.search).get('plan');
    if (param && PLANS[param]) {
      localStorage.setItem(ACTIVE_PLAN_STORAGE_KEY, param);
      return param;
    }
    const saved = localStorage.getItem(ACTIVE_PLAN_STORAGE_KEY);
    if (saved && PLANS[saved]) return saved;
  } catch (e) {}
  return 'plan1';
}

export function setActivePlanId(planId) {
  const id = PLANS[planId] ? planId : 'plan1';
  try {
    localStorage.setItem(ACTIVE_PLAN_STORAGE_KEY, id);
    const url = new URL(window.location.href);
    url.searchParams.set('plan', id);
    window.history.replaceState({}, '', url.toString());
  } catch (e) {}
  return id;
}

export function loadLayoutState(planId = 'plan1') {
  const plan = getPlanSpec(planId);
  const defaults = plan.defaultFurniture;
  try {
    let raw = localStorage.getItem(plan.storageKey);
    if (!raw && plan.id === 'plan1') {
      raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedVersion = Number.isFinite(parsed?.layoutVersion) ? parsed.layoutVersion : 0;
      const plan3DiningReorg = plan.id === 'plan3' && (parsed?.plan3DiningReorgVersion || 0) < 1;
      const oldStairHx = Number.isFinite(parsed?.architecture?.stair?.hx) ? parsed.architecture.stair.hx : DEFAULT_ARCHITECTURE.stair.hx;
      const oldBathHx = Number.isFinite(parsed?.architecture?.commonBath?.hx) ? parsed.architecture.commonBath.hx : DEFAULT_ARCHITECTURE.commonBath.hx;
      const oldBathHy = Number.isFinite(parsed?.architecture?.commonBath?.hy) ? parsed.architecture.commonBath.hy : DEFAULT_ARCHITECTURE.commonBath.hy;
      const architectureShiftX = savedVersion < 10;
      const serviceRearranged = savedVersion < 11;
      const commonBathRedesigned = savedVersion < 12;
      const commonBathRepositioned = savedVersion < 14;
      const kitchenReconfigured = savedVersion < 15;
      const rearWingSwapped = plan.id === 'plan1' && savedVersion < 16;
      const kitchenSplit = savedVersion < 17;
      const spiralStairReconfigured = (plan.id === 'plan1' && savedVersion < 18) || (plan.id === 'plan2' && savedVersion < 19);
      const hasSavedFurniture = Array.isArray(parsed?.furniture);
      const oldKitchenItem = hasSavedFurniture ? parsed.furniture.find((item) => item.id === 'f_kitchen_l') : null;
      const legacyKitchenDefault = plan.id === 'plan2'
        ? { hx: 1.875, hy: 12.775, w: 3.15, d: 3.05, rotDeg: 0 }
        : { hx: -1.65, hy: 10.72, w: 3.55, d: 3.32, rotDeg: 0 };
      const migratedBathHx = architectureShiftX ? oldBathHx - 0.125 : oldBathHx;
      const commonBathHx = commonBathRepositioned ? DEFAULT_ARCHITECTURE.commonBath.hx
        : commonBathRedesigned ? Math.max(1.775, Math.min(2.30, migratedBathHx - 0.05)) : migratedBathHx;
      const commonBathHy = commonBathRepositioned ? DEFAULT_ARCHITECTURE.commonBath.hy
        : commonBathRedesigned ? Math.max(5.50, Math.min(6.40, oldBathHy - 0.30)) : oldBathHy;
      const savedOpenings = parsed?.openings && typeof parsed.openings === 'object'
        ? Object.fromEntries(Object.entries(parsed.openings).filter(([, v]) => Number.isFinite(v?.offsetM)).map(([id, v]) => [id, { offsetM: v.offsetM }]))
        : {};
      const savedElectricalPoints = parsed?.electricalPoints && typeof parsed.electricalPoints === 'object'
        ? Object.fromEntries(Object.entries(parsed.electricalPoints)
          .filter(([, v]) => Number.isFinite(v?.hx) && Number.isFinite(v?.hy))
          .map(([id, v]) => [id, { hx: v.hx, hy: v.hy }]))
        : {};
      if (serviceRearranged) {
        delete savedOpenings.D6;
        delete savedOpenings.D8;
      }
      if (commonBathRepositioned) {
        delete savedOpenings.D7;
        delete savedOpenings.W9;
        delete savedOpenings.W16;
      }
      if (plan3DiningReorg) {
        delete savedOpenings.D7;
        delete savedOpenings.W16;
      }
      if (rearWingSwapped) {
        ['D4', 'D5', 'D6', 'D8', 'D_KITCH', 'W3', 'W4', 'W7', 'W8', 'W11', 'W13', 'W15', 'V2'].forEach((id) => delete savedOpenings[id]);
      }
      const savedFurniture = hasSavedFurniture
        ? migrateSavedFurniture(parsed.furniture, savedVersion)
        : defaults.map((it) => ({ ...it }));
      const rearResetIds = ['f_kitchen_hob', 'f_kitchen_sink', 'f_kitchen_prep', 'f_fridge', 'f_kids_bunk1', 'f_kids_desk1', 'f_kids_ward1', 'f_bath3_wc', 'f_bath3_sink', 'f_laundry_set'];
      let furniture = savedFurniture.filter((item) => item.id !== 'f_cbath_sink' && item.id !== 'f_kitchen_l' && !(rearWingSwapped && item.id === 'f_kids_desk2')).map((item) => {
        let moved = architectureShiftX && item.id === 'f_cbath_wc'
          ? { ...item, hx: +(item.hx - 0.125).toFixed(2) }
          : { ...item };
        if (commonBathRepositioned && hasSavedFurniture && ['f_cbath_wc', 'f_cbath_tap', 'f_sectional', 'f_single_seat', 'f_coffee_tbl', 'f_library', 'f_desktop', 'f_living_rug'].includes(item.id)) {
          const fixture = defaults.find((candidate) => candidate.id === item.id);
          if (fixture) moved = { ...fixture };
        }
        if ((kitchenReconfigured || rearWingSwapped) && hasSavedFurniture && rearResetIds.includes(item.id)) {
          const fixture = defaults.find((candidate) => candidate.id === item.id);
          if (fixture) moved = { ...fixture };
        }
        if (serviceRearranged) {
          const shiftY = ['f_bath3_wc', 'f_bath3_sink', 'f_laundry_set'].includes(item.id)
            ? 3.4666
            : ['f_kids_bunk1', 'f_kids_desk1', 'f_kids_desk2', 'f_kids_ward1'].includes(item.id) ? -1.90 : 0;
          if (shiftY) moved = { ...moved, hy: +(moved.hy + shiftY).toFixed(2) };
        }
        return moved;
      });
      if (kitchenSplit) {
        const source = oldKitchenItem && !kitchenReconfigured && !rearWingSwapped ? oldKitchenItem : legacyKitchenDefault;
        const scaleX = Number.isFinite(source.w) && source.w > 0 ? source.w / legacyKitchenDefault.w : 1;
        const scaleY = Number.isFinite(source.d) && source.d > 0 ? source.d / legacyKitchenDefault.d : 1;
        const angle = (Number.isFinite(source.rotDeg) ? source.rotDeg : 0) * Math.PI / 180;
        const kitchenParts = defaults.filter((item) => ['f_kitchen_hob', 'f_kitchen_sink', 'f_kitchen_prep'].includes(item.id));
        kitchenParts.forEach((part) => {
          const dx = (part.hx - legacyKitchenDefault.hx) * scaleX * (source.flipX ? -1 : 1);
          const dy = (part.hy - legacyKitchenDefault.hy) * scaleY;
          const migrated = {
            ...part,
            hx: +(source.hx + dx * Math.cos(angle) - dy * Math.sin(angle)).toFixed(3),
            hy: +(source.hy + dx * Math.sin(angle) + dy * Math.cos(angle)).toFixed(3),
            w: +(part.w * scaleX).toFixed(3),
            d: +(part.d * scaleY).toFixed(3),
            rotDeg: (Number.isFinite(source.rotDeg) ? source.rotDeg : 0) + (part.rotDeg || 0),
            flipX: Boolean(source.flipX),
          };
          ['hobOffsetX', 'sinkOffsetX', 'boardOffsetX'].forEach((key) => { if (Number.isFinite(migrated[key])) migrated[key] *= scaleX; });
          ['hobOffsetY', 'sinkOffsetY', 'boardOffsetY'].forEach((key) => { if (Number.isFinite(migrated[key])) migrated[key] *= scaleY; });
          const existingIndex = furniture.findIndex((item) => item.id === migrated.id);
          if (existingIndex >= 0) furniture[existingIndex] = migrated;
          else furniture.push(migrated);
        });
      }
      if (commonBathRepositioned) {
        ['f_cbath_wc', 'f_cbath_tap', 'f_sectional', 'f_single_seat', 'f_coffee_tbl', 'f_library', 'f_desktop', 'f_living_rug'].forEach((id) => {
          if (furniture.some((item) => item.id === id)) return;
          const fixture = defaults.find((item) => item.id === id);
          if (fixture) furniture.push({ ...fixture });
        });
      }
      if (kitchenReconfigured || rearWingSwapped) {
        rearResetIds.forEach((id) => {
          if (furniture.some((item) => item.id === id)) return;
          const fixture = defaults.find((item) => item.id === id);
          if (fixture) furniture.push({ ...fixture });
        });
      }
      if (plan3DiningReorg) {
        ['f_dining_6', 'f_cbath_wc', 'f_cbath_tap'].forEach((id) => {
          const fixture = defaults.find((item) => item.id === id);
          if (!fixture) return;
          const index = furniture.findIndex((item) => item.id === id);
          if (index >= 0) furniture[index] = { ...fixture };
          else furniture.push({ ...fixture });
        });
      }
      const architectureDefaults = getArchitectureDefaults(plan.id);
      let stairHx = commonBathRepositioned || spiralStairReconfigured ? DEFAULT_ARCHITECTURE.stair.hx
        : architectureShiftX ? Math.max(2.30, Math.min(2.40, oldStairHx - 0.10)) : oldStairHx;
      let stairHy = commonBathRepositioned || spiralStairReconfigured ? DEFAULT_ARCHITECTURE.stair.hy
        : Number.isFinite(parsed?.architecture?.stair?.hy) ? parsed.architecture.stair.hy : DEFAULT_ARCHITECTURE.stair.hy;
      let commonBathPositionHx = commonBathHx;
      let commonBathY = commonBathHy;
      if (plan3DiningReorg) {
        stairHx = architectureDefaults.stair.hx;
        stairHy = architectureDefaults.stair.hy;
        commonBathPositionHx = architectureDefaults.commonBath.hx;
        commonBathY = architectureDefaults.commonBath.hy;
      }
      return {
        layoutVersion: LAYOUT_SCHEMA_VERSION,
        ...(plan.id === 'plan3' ? { plan3DiningReorgVersion: 1 } : {}),
        housePlacement: {
          xOffsetM: Number.isFinite(parsed?.housePlacement?.xOffsetM) ? parsed.housePlacement.xOffsetM : 0,
          yOffsetM: Number.isFinite(parsed?.housePlacement?.yOffsetM) ? parsed.housePlacement.yOffsetM : HOUSE.yOffsetM,
        },
        architecture: {
          stair: { hx: stairHx, hy: stairHy },
          commonBath: { hx: commonBathPositionHx, hy: commonBathY },
        },
        openings: savedOpenings,
        electricalPoints: savedElectricalPoints,
        furniture,
      };
    }
  } catch (e) {
    // Fallback to defaults if storage is unavailable
  }
  return {
    layoutVersion: LAYOUT_SCHEMA_VERSION,
    ...(plan.id === 'plan3' ? { plan3DiningReorgVersion: 1 } : {}),
    housePlacement: { ...DEFAULT_HOUSE_PLACEMENT },
    architecture: getArchitectureDefaults(plan.id),
    openings: {},
    electricalPoints: {},
    furniture: defaults.map((it) => ({ ...it })),
  };
}

export function saveLayoutState(layout, planId = 'plan1') {
  const plan = getPlanSpec(planId);
  try {
    layout.layoutVersion = LAYOUT_SCHEMA_VERSION;
    localStorage.setItem(plan.storageKey, JSON.stringify(layout));
  } catch (e) {
    // Ignore storage errors
  }
}

export function resetLayoutState(planId = 'plan1') {
  const plan = getPlanSpec(planId);
  try {
    localStorage.removeItem(plan.storageKey);
    if (plan.id === 'plan1') localStorage.removeItem(LAYOUT_STORAGE_KEY);
  } catch (e) {}
  return {
    layoutVersion: LAYOUT_SCHEMA_VERSION,
    ...(plan.id === 'plan3' ? { plan3DiningReorgVersion: 1 } : {}),
    housePlacement: { ...DEFAULT_HOUSE_PLACEMENT },
    architecture: getArchitectureDefaults(plan.id),
    openings: {},
    electricalPoints: {},
    furniture: plan.defaultFurniture.map((it) => ({ ...it })),
  };
}
