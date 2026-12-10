// Shared architectural plan specification (all coordinates in meters)
// Plot orientation:
//   x: West (-x) to East (+x), centered on plot midline x = 0
//   y: South Front (y = 0) to North Back (y = 24.55)
// House local coordinates (hx, hy) are mapped onto the plot by (x = hx, y = HOUSE_Y0 + hy)
// or mirrored East<->West when mirrorX = true (puts Living/Dining/Kitchen on West Road Side).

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
  extWallT: 0.20,
  spineWallT: 0.15,
  partWallT: 0.12,
  spineX0: 0.15,
  spineX1: 0.30,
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
    notes: 'Open 14.49 m² living room & foyer with clear west passage to dining, east-wall seating under W1, SE desktop workstation, built-in timber library partition wall, and direct NE corner access to the under-stair guest WC.',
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
    notes: 'Compact stair starting halfway at the back of the WC (y = 6.05 m): rises 4 steps north to the split landing, turns right across wide rectangular steps, and climbs south directly above the sunken common WC to the open terrace.',
  },
  {
    id: 'common_bath',
    name: 'Sunken Under-Stair Common WC',
    shortName: 'Under-Stair WC (-0.32m)',
    wing: 'public',
    x0: 2.35,
    x1: 3.45,
    y0: 4.80,
    y1: 6.05,
    color: '#cfe9f0',
    floorType: 'tile_bath',
    notes: 'Compact 1.10 × 1.25 m guest WC with floor sunken 0.32 m below plinth level (step down inside D7), providing 2.22–3.31 m clear standing height beneath the upper east stair flight while keeping the WC footprint untouched.',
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
    notes: 'പടിഞ്ഞാറൻ വിങ്ങിൽ (3.60 × 3.37 മീ) U-രൂപത്തിലുള്ള വിശാലമായ അടുക്കള: ഡൈനിംഗിൽ നിന്ന് D_KITCH വഴി നേരിട്ട് പ്രവേശനം, തെക്കൻ കൗണ്ടറിൽ ഹോബും ചിമ്മിനിയും, പടിഞ്ഞാറൻ W7 ജനലിനടിയിൽ സിങ്കും, വടക്കൻ കൗണ്ടറിൽ പ്രെപ്പ്/ചോപ്പിംഗ് ഏരിയയും ഫ്രിഡ്ജും. വടക്കുപടിഞ്ഞാറ് D8 വഴി ലോൺട്രി & സ്റ്റോറിലേക്ക് നേരിട്ടുള്ള പ്രവേശനം.',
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
    notes: 'Ensuite to Bedroom 1; same 1.75 × 1.80 m floor size as Baths 2 and 3.',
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
    notes: 'Ensuite to Bedroom 2; same 1.75 × 1.80 m floor size as Baths 1 and 3. Provide a mechanical exhaust duct to roof level.',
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
    notes: 'North-east Bedroom 3 (3.15 × 3.05 m) entered directly from Dining via D5, with private ensuite entry into Bath 3 via D4 across the spine wall.',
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
    notes: 'Ensuite to Bedroom 3 (1.75 × 1.80 m), positioned beside Bedroom 3 with direct entry via D4 and exterior ventilation through rear window W8.',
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
    notes: 'North-west Laundry & Storage (1.75 × 1.80 m) directly behind the Kitchen via open doorway D8, with D6 opening to the rear yard.',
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
  { id: 'part_mb_bath1', x0: -3.45, y0: 3.5667, x1: 0.15, y1: 3.6667, exterior: false },
  { id: 'part_bath1_bed2', x0: -3.45, y0: 5.4667, x1: 0.15, y1: 5.5667, exterior: false },
  { id: 'part_bed2_bed3', x0: -3.45, y0: 8.9334, x1: 0.15, y1: 9.0334, exterior: false },
  { id: 'part_bed3_service', x0: -3.45, y0: 12.40, x1: 0.15, y1: 12.50, exterior: false },
  // Paired ensuite baths after Bedroom 1; Laundry (west) and Bath 3 (east) behind Kitchen
  { id: 'part_bath1_bath2', x0: -1.70, y0: 3.6667, x1: -1.60, y1: 5.4667, exterior: false },
  { id: 'part_bath3_laundry', x0: -1.70, y0: 12.50, x1: -1.60, y1: 14.30, exterior: false },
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
    label: 'D7 (Under-Stair Common WC)',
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
  { id: 'W16', label: 'W16 (Under-Stair WC High Window)', wallId: 'ext_east', orientation: 'V', x: 3.55, y0: 5.05, y1: 5.65, sill: 1.32, height: 0.48 },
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

  const mainFootprintSqM = +(HOUSE.widthM * HOUSE.lengthM).toFixed(2);
  const mainFootprintSqFt = +(mainFootprintSqM * 10.76391).toFixed(1);

  const porchSqM = +(HOUSE.porchWidthM * HOUSE.porchDepthM).toFixed(2);
  const porchSqFt = +(porchSqM * 10.76391).toFixed(1);

  const totalBuiltSqM = +(mainFootprintSqM + porchSqM).toFixed(2);
  const totalBuiltSqFt = +(totalBuiltSqM * 10.76391).toFixed(1);
  const usedCents = +(totalBuiltSqM / 40.46856).toFixed(3);
  const usedPct = +((totalBuiltSqM / PLOT.areaSqM) * 100).toFixed(1);

  const openSqM = +(PLOT.areaSqM - totalBuiltSqM).toFixed(2);
  const openSqFt = +(openSqM * 10.76391).toFixed(1);
  const openCents = +(PLOT.areaCents - usedCents).toFixed(3);
  const openPct = +(100 - usedPct).toFixed(1);

  return {
    roomStats,
    carpetSqM,
    carpetSqFt,
    mainFootprintSqM,
    mainFootprintSqFt,
    porchSqM,
    porchSqFt,
    totalBuiltSqM,
    totalBuiltSqFt,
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
const LAYOUT_SCHEMA_VERSION = 16;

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

export function getPlotHalfWidthAtY(py) {
  const t = Math.max(0, Math.min(1, py / PLOT.depthM));
  return (PLOT.frontSouthM + (PLOT.backNorthM - PLOT.frontSouthM) * t) / 2;
}

export const DEFAULT_FURNITURE = [
  { id: 'f_kitchen_l', type: 'kitchen_u', name: 'U-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ', hx: -1.65, hy: 10.72, w: 3.55, d: 3.32, rotDeg: 0 },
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
  { type: 'kitchen_u', name: 'U-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ (West)', w: 3.55, d: 3.32 },
  { type: 'kitchen_u_ne', name: 'U-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ (NE)', w: 3.15, d: 3.05 },
  { type: 'kitchen_l', name: 'L-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ', w: 1.92, d: 2.66 },
  { type: 'laundry_set', name: 'Washing Machine + Rack', w: 1.44, d: 0.68 },
  { type: 'plant', name: 'Potted Plant', w: 0.48, d: 0.48 },
  { type: 'bookcase', name: 'Timber Book Library', w: 1.25, d: 0.22 },
  { type: 'desktop_desk', name: 'Desktop Computer Workstation', w: 0.80, d: 0.52 },
];

// ==================== PLAN 2: EQUAL 130.6 SQ.FT BEDROOMS + NORTH-EAST OPEN KITCHEN ====================
const ROOMS_PLAN2_OVERRIDES = {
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
    notes: 'North-east U-shaped Open Kitchen (3.15 × 3.05 m): left counter hob, right window sink under W3/W4, fridge by entry, and open NW passage to Laundry & Store.',
  },
  kids_room: {
    x0: -3.45,
    x1: 0.15,
    y0: 9.0334,
    y1: 12.40,
    notes: 'Bedroom 3 in the west private wing (3.60 × 3.37 m, matching Bedrooms 1 and 2 in size); directly followed by Bath 3 and Laundry/Storage.',
  },
  bath_3: {
    x0: -3.45,
    x1: -1.70,
    y0: 12.50,
    y1: 14.30,
    notes: 'Ensuite Bath 3 (1.75 × 1.80 m) at the NW corner, matching Baths 1 and 2, with rear window W8 and west ventilator V2.',
  },
  laundry_storage: {
    x0: -1.60,
    x1: 0.15,
    y0: 12.50,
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
  f_kitchen_l: { id: 'f_kitchen_l', type: 'kitchen_u_ne', name: 'U-ആകൃതിയിലുള്ള അടുക്കള കൗണ്ടർ', hx: 1.875, hy: 12.775, w: 3.15, d: 3.05, rotDeg: 0 },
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

export const ACTIVE_PLAN_STORAGE_KEY = 'homeplan_active_plan';

export const PLANS = {
  plan1: {
    id: 'plan1',
    title: 'Plan 1',
    badge: 'Plan 1 • West Kitchen (130.6 sf) + NE Bed 3 (103.4 sf)',
    storageKey: 'homeplan_edits_v8_plan1',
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
    rooms: ROOMS_PLAN2,
    walls: WALLS_PLAN2,
    doors: DOORS_PLAN2,
    windows: WINDOWS_PLAN2,
    defaultFurniture: DEFAULT_FURNITURE_PLAN2,
  },
};

export function getPlanSpec(planId = 'plan1') {
  return PLANS[planId] || PLANS.plan1;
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
      const oldStairHx = Number.isFinite(parsed?.architecture?.stair?.hx) ? parsed.architecture.stair.hx : DEFAULT_ARCHITECTURE.stair.hx;
      const oldBathHx = Number.isFinite(parsed?.architecture?.commonBath?.hx) ? parsed.architecture.commonBath.hx : DEFAULT_ARCHITECTURE.commonBath.hx;
      const oldBathHy = Number.isFinite(parsed?.architecture?.commonBath?.hy) ? parsed.architecture.commonBath.hy : DEFAULT_ARCHITECTURE.commonBath.hy;
      const architectureShiftX = savedVersion < 10;
      const serviceRearranged = savedVersion < 11;
      const commonBathRedesigned = savedVersion < 12;
      const commonBathRepositioned = savedVersion < 14;
      const kitchenReconfigured = savedVersion < 15;
      const rearWingSwapped = plan.id === 'plan1' && savedVersion < 16;
      const hasSavedFurniture = Array.isArray(parsed?.furniture);
      const migratedBathHx = architectureShiftX ? oldBathHx - 0.125 : oldBathHx;
      const commonBathHx = commonBathRepositioned ? DEFAULT_ARCHITECTURE.commonBath.hx
        : commonBathRedesigned ? Math.max(1.775, Math.min(2.30, migratedBathHx - 0.05)) : migratedBathHx;
      const commonBathHy = commonBathRepositioned ? DEFAULT_ARCHITECTURE.commonBath.hy
        : commonBathRedesigned ? Math.max(5.50, Math.min(6.40, oldBathHy - 0.30)) : oldBathHy;
      const savedOpenings = parsed?.openings && typeof parsed.openings === 'object'
        ? Object.fromEntries(Object.entries(parsed.openings).filter(([, v]) => Number.isFinite(v?.offsetM)).map(([id, v]) => [id, { offsetM: v.offsetM }]))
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
      if (rearWingSwapped) {
        ['D4', 'D5', 'D6', 'D8', 'D_KITCH', 'W3', 'W4', 'W7', 'W8', 'W11', 'W13', 'W15', 'V2'].forEach((id) => delete savedOpenings[id]);
      }
      const savedFurniture = hasSavedFurniture
        ? migrateSavedFurniture(parsed.furniture, savedVersion)
        : defaults.map((it) => ({ ...it }));
      const rearResetIds = ['f_kitchen_l', 'f_fridge', 'f_kids_bunk1', 'f_kids_desk1', 'f_kids_ward1', 'f_bath3_wc', 'f_bath3_sink', 'f_laundry_set'];
      const furniture = savedFurniture.filter((item) => item.id !== 'f_cbath_sink' && !(rearWingSwapped && item.id === 'f_kids_desk2')).map((item) => {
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
      return {
        layoutVersion: LAYOUT_SCHEMA_VERSION,
        housePlacement: {
          xOffsetM: Number.isFinite(parsed?.housePlacement?.xOffsetM) ? parsed.housePlacement.xOffsetM : 0,
          yOffsetM: Number.isFinite(parsed?.housePlacement?.yOffsetM) ? parsed.housePlacement.yOffsetM : HOUSE.yOffsetM,
        },
        architecture: {
          stair: {
            hx: commonBathRepositioned ? DEFAULT_ARCHITECTURE.stair.hx
              : architectureShiftX ? Math.max(2.30, Math.min(2.40, oldStairHx - 0.10)) : oldStairHx,
            hy: commonBathRepositioned ? DEFAULT_ARCHITECTURE.stair.hy
              : Number.isFinite(parsed?.architecture?.stair?.hy) ? parsed.architecture.stair.hy : DEFAULT_ARCHITECTURE.stair.hy,
          },
          commonBath: {
            hx: commonBathHx,
            hy: commonBathHy,
          },
        },
        openings: savedOpenings,
        furniture,
      };
    }
  } catch (e) {
    // Fallback to defaults if storage is unavailable
  }
  return {
    layoutVersion: LAYOUT_SCHEMA_VERSION,
    housePlacement: { ...DEFAULT_HOUSE_PLACEMENT },
    architecture: structuredClone(DEFAULT_ARCHITECTURE),
    openings: {},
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
    housePlacement: { ...DEFAULT_HOUSE_PLACEMENT },
    architecture: structuredClone(DEFAULT_ARCHITECTURE),
    openings: {},
    furniture: plan.defaultFurniture.map((it) => ({ ...it })),
  };
}
