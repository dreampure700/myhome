export const WALL_THICKNESS_IN = 10;
export const WALL_THICKNESS_M = WALL_THICKNESS_IN * 0.0254;

const EPSILON = 1e-4;

function isHorizontal(rect) {
  return rect.x1 - rect.x0 >= rect.y1 - rect.y0;
}

export function normalizeWallThickness(walls = [], houseLengthM, thicknessM = WALL_THICKNESS_M) {
  return walls.map((wall) => {
    const next = { ...wall };
    if (wall.curtain || (Number.isFinite(wall.height) && wall.height < 3.0)) {
      next.modelledThicknessM = 0;
      return next;
    }
    if (isHorizontal(wall)) {
      if (wall.exterior && wall.y0 <= EPSILON) {
        next.y1 = next.y0 + thicknessM;
      } else if (wall.exterior && Number.isFinite(houseLengthM) && wall.y1 >= houseLengthM - EPSILON) {
        next.y0 = next.y1 - thicknessM;
      } else {
        const center = (wall.y0 + wall.y1) / 2;
        next.y0 = center - thicknessM / 2;
        next.y1 = center + thicknessM / 2;
      }
    } else if (wall.exterior && wall.x0 < 0) {
      next.x1 = next.x0 + thicknessM;
    } else if (wall.exterior && wall.x1 > 0) {
      next.x0 = next.x1 - thicknessM;
    } else {
      const center = (wall.x0 + wall.x1) / 2;
      next.x0 = center - thicknessM / 2;
      next.x1 = center + thicknessM / 2;
    }
    next.modelledThicknessM = thicknessM;
    return next;
  });
}

export function alignOpeningsToWalls(openings = [], walls = [], thicknessM = WALL_THICKNESS_M) {
  const wallById = new Map(walls.map((wall) => [wall.id, wall]));
  return openings.map((opening) => {
    const wall = wallById.get(opening.wallId);
    if (!wall) return { ...opening };
    const existingWallThickness = opening.orientation === 'H' ? wall.y1 - wall.y0 : wall.x1 - wall.x0;
    const next = { ...opening, thickness: wall.modelledThicknessM || existingWallThickness || thicknessM };
    if (opening.orientation === 'H' && Number.isFinite(opening.y)) next.y = (wall.y0 + wall.y1) / 2;
    if (opening.orientation === 'V' && Number.isFinite(opening.x)) next.x = (wall.x0 + wall.x1) / 2;
    return next;
  });
}

export function alignRoomsToWalls(rooms = [], originalWalls = [], thickWalls = []) {
  const movedFace = (room, edge, axis, wallSide, roomStart, roomEnd) => {
    let value = room[edge];
    for (let i = 0; i < originalWalls.length; i += 1) {
      const before = originalWalls[i];
      const after = thickWalls[i];
      if (isHorizontal(before) !== (axis === 'y')) continue;
      const wallStart = axis === 'x' ? before.y0 : before.x0;
      const wallEnd = axis === 'x' ? before.y1 : before.x1;
      if (Math.min(roomEnd, wallEnd) - Math.max(roomStart, wallStart) <= EPSILON) continue;
      const beforeFace = wallSide === 'low' ? (axis === 'x' ? before.x1 : before.y1) : (axis === 'x' ? before.x0 : before.y0);
      if (Math.abs(beforeFace - room[edge]) > 0.015) continue;
      const afterFace = wallSide === 'low' ? (axis === 'x' ? after.x1 : after.y1) : (axis === 'x' ? after.x0 : after.y0);
      value = wallSide === 'low' ? Math.max(value, afterFace) : Math.min(value, afterFace);
    }
    return value;
  };

  return rooms.map((room) => {
    let x0 = movedFace(room, 'x0', 'x', 'low', room.y0, room.y1);
    let x1 = movedFace(room, 'x1', 'x', 'high', room.y0, room.y1);
    let y0 = movedFace(room, 'y0', 'y', 'low', room.x0, room.x1);
    let y1 = movedFace(room, 'y1', 'y', 'high', room.x0, room.x1);
    if (x1 - x0 < 0.35 || y1 - y0 < 0.35) ({ x0, x1, y0, y1 } = room);
    const oldArea = (room.x1 - room.x0) * (room.y1 - room.y0);
    const newArea = (x1 - x0) * (y1 - y0);
    const areaScale = oldArea > EPSILON ? newArea / oldArea : 1;
    const next = { ...room, x0, x1, y0, y1 };
    if (Number.isFinite(room.areaOverrideSqM)) next.areaOverrideSqM = +(room.areaOverrideSqM * areaScale).toFixed(2);
    if (Number.isFinite(room.areaM2)) next.areaM2 = +newArea.toFixed(2);
    return next;
  });
}

function intersect(a, b) {
  const rect = {
    x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0),
    x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1),
  };
  return rect.x1 - rect.x0 > EPSILON && rect.y1 - rect.y0 > EPSILON ? rect : null;
}

function subtractRect(rect, hole) {
  const hit = intersect(rect, hole);
  if (!hit) return [rect];
  return [
    { x0: rect.x0, x1: rect.x1, y0: rect.y0, y1: hit.y0 },
    { x0: rect.x0, x1: rect.x1, y0: hit.y1, y1: rect.y1 },
    { x0: rect.x0, x1: hit.x0, y0: hit.y0, y1: hit.y1 },
    { x0: hit.x1, x1: rect.x1, y0: hit.y0, y1: hit.y1 },
  ].filter((part) => part.x1 - part.x0 > EPSILON && part.y1 - part.y0 > EPSILON);
}

function unionArea(rectangles) {
  const rects = rectangles.filter((r) => r && r.x1 - r.x0 > EPSILON && r.y1 - r.y0 > EPSILON);
  const xEdges = [...new Set(rects.flatMap((r) => [r.x0, r.x1]))].sort((a, b) => a - b);
  let area = 0;
  for (let i = 0; i < xEdges.length - 1; i += 1) {
    const x0 = xEdges[i], x1 = xEdges[i + 1];
    const intervals = rects.filter((r) => r.x0 < x1 - EPSILON && r.x1 > x0 + EPSILON)
      .map((r) => [r.y0, r.y1]).sort((a, b) => a[0] - b[0]);
    let covered = 0, start = null, end = null;
    intervals.forEach(([lo, hi]) => {
      if (start === null) { start = lo; end = hi; }
      else if (lo <= end + EPSILON) end = Math.max(end, hi);
      else { covered += end - start; start = lo; end = hi; }
    });
    if (start !== null) covered += end - start;
    area += (x1 - x0) * covered;
  }
  return area;
}

export function wallFootprintArea(walls = [], { bounds, exclusions = [] } = {}) {
  let rects = walls.filter((wall) => wall.modelledThicknessM > 0)
    .map(({ x0, y0, x1, y1 }) => ({ x0, y0, x1, y1 }));
  if (bounds) rects = rects.map((rect) => intersect(rect, bounds)).filter(Boolean);
  exclusions.forEach((hole) => { rects = rects.flatMap((rect) => subtractRect(rect, hole)); });
  return +unionArea(rects).toFixed(3);
}

export function doorOpeningExclusions(doors = [], thicknessM = WALL_THICKNESS_M) {
  return doors.map((door) => {
    const wallThickness = Number.isFinite(door.thickness) ? door.thickness : thicknessM;
    return door.orientation === 'H'
      ? { x0: door.x0, x1: door.x1, y0: door.y - wallThickness / 2, y1: door.y + wallThickness / 2 }
      : { x0: door.x - wallThickness / 2, x1: door.x + wallThickness / 2, y0: door.y0, y1: door.y1 };
  });
}
