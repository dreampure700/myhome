const BEDROOM_IDS = /^(bedroom_|kids_room$|upper_bed)/;
const BATHROOM_IDS = /^(bath_|upper_bath)/;

function inside(point, room) {
  return point.hx >= room.x0 - 0.05 && point.hx <= room.x1 + 0.05
    && point.hy >= room.y0 - 0.05 && point.hy <= room.y1 + 0.05;
}

export function buildElectricalLayout({ planId, floor = 'ground', rooms, furniture = [], electricalPointPositions = {} }) {
  const points = [];
  const point = (id, type, hx, hy, label, room, circuit, detail = '') => {
    const saved = electricalPointPositions?.[id];
    points.push({ id, type,
      hx: Number.isFinite(saved?.hx) ? saved.hx : hx,
      hy: Number.isFinite(saved?.hy) ? saved.hy : hy,
      label, room, circuit, detail });
  };
  const getFurniture = (id) => furniture.find((item) => item.id === id);
  const roomCenter = (room) => ({ hx: (room.x0 + room.x1) / 2, hy: (room.y0 + room.y1) / 2 });
  const upper = floor === 'upper';
  const panel = upper ? { hx: 3.06, hy: 6.48 } : { hx: 3.04, hy: 0.46 };
  const maxY = upper ? 12.40 : (planId === 'plan3' ? 12.40 : 14.30);
  const kitchen = rooms.find((room) => room.id === 'kitchen');
  const kitchenCenter = kitchen ? roomCenter(kitchen) : { hx: -1.6, hy: 11.0 };
  const kitchenBusX = kitchenCenter.hx > 0 ? 3.22 : -3.22;

  if (upper) {
    point('sub-db', 'panel', panel.hx, panel.hy, 'SDB', 'First-floor hall', 'main', 'Sub-distribution board fed from the ground-floor main DB');
    point('riser-up', 'riser', 1.86, 12.12, 'R', 'Service riser', 'main', 'Protected feeder riser from the ground-floor main board');
  } else {
    point('meter', 'meter', 3.83, 0.46, 'M', 'Road-side service entry', 'main', 'Service meter and incoming supply');
    point('main-db', 'panel', panel.hx, panel.hy, 'DB', 'Entrance / foyer', 'main', 'Main isolator, RCCB/RCD and labeled MCB circuits');
    point('earth', 'earth', 3.83, 0.90, 'E', 'Service entry', 'main', 'Earth electrode / main earthing terminal');
  }

  const addLightFan = (room, id = room.id) => {
    const c = roomCenter(room);
    point(`${id}-lf`, 'lightFan', c.hx, c.hy, 'F/L', room.name, 'L1', 'Combined ceiling light and fan point');
  };
  const addLight = (room, id, label = 'L') => {
    const c = roomCenter(room);
    point(`${id}-light`, 'light', c.hx, c.hy, label, room.name, 'L1', 'Ceiling light point');
  };
  const addSwitch = (room, id, side = 'spine') => {
    const hy = Math.min(room.y1 - 0.25, room.y0 + 0.38);
    const hx = side === 'spine'
      ? (room.x1 <= 0.30 ? 0.40 : Math.min(room.x1 - 0.18, 3.25))
      : room.x0 + 0.18;
    point(`${id}-sw`, 'switch', hx, hy, 'S', room.name, 'L1', 'Switchboard placed beside the room entrance');
  };
  const addSocket = (id, hx, hy, label, room, circuit = 'P1', detail = 'General-purpose socket point') => {
    point(id, 'socket', hx, hy, label, room, circuit, detail);
  };

  rooms.forEach((room) => {
    const c = roomCenter(room);
    const id = room.id;
    if (BEDROOM_IDS.test(id)) {
      addLightFan(room);
      addSwitch(room, id);
      const bed = upper
        ? null
        : furniture.find((item) => item.type === 'queen_bed' && inside(item, room));
      const bedCenter = bed ? { hx: bed.hx, hy: bed.hy } : c;
      addSocket(`${id}-bed-left`, Math.max(room.x0 + 0.16, bedCenter.hx - 1.10), bedCenter.hy + 0.50, '6A', room.name, 'P1', 'Bedside socket');
      addSocket(`${id}-bed-right`, Math.min(room.x1 - 0.16, bedCenter.hx + 1.10), bedCenter.hy + 0.50, '6A', room.name, 'P1', 'Bedside socket');
      const acX = room.x0 < -1 ? room.x0 + 0.18 : room.x1 - 0.18;
      point(`${id}-ac`, 'dedicated', acX, c.hy, 'AC', room.name, 'P3', 'High-level air-conditioner isolator point');
      addSocket(`${id}-spare`, room.x1 > 0.30 ? room.x1 - 0.18 : room.x0 + 0.18, room.y1 - 0.28, '6A', room.name, 'P1', 'General socket point');
      return;
    }

    if (BATHROOM_IDS.test(id) || id === 'common_bath') {
      addLight(room, id);
      point(`${id}-exhaust`, 'exhaust', room.x0 < 0 ? room.x0 + 0.15 : room.x1 - 0.15, room.y1 - 0.25, 'EX', room.name, 'L1', 'Bathroom exhaust fan point; use protected wet-area circuit');
      addSwitch(room, id, 'spine');
      if (id !== 'common_bath') {
        point(`${id}-geyser`, 'dedicated', room.x1 - 0.18, room.y1 - 0.18, 'G16', room.name, 'P3', 'Dedicated geyser point with an isolator outside the wet zone');
      }
      return;
    }

    if (id === 'living') {
      addLightFan(room);
      addSwitch(room, id, 'entry');
      addSocket('living-socket-west', room.x0 + 0.18, c.hy, '6A', room.name, 'P1');
      addSocket('living-socket-east', room.x1 - 0.18, room.y0 + 0.55, '6A', room.name, 'P1');
      const desk = getFurniture('f_desktop');
      if (desk) {
        addSocket('desktop-power', desk.hx, desk.hy - 0.28, '6A', 'Desktop workstation', 'P1', 'Desk socket');
        point('desktop-data', 'data', desk.hx - 0.16, desk.hy - 0.28, 'LAN', 'Desktop workstation', 'D1', 'Wired network point');
      }
      return;
    }

    if (id === 'staircase' || id === 'upper_landing' || id === 'upper_north_landing') {
      const lightSpots = upper
        ? id === 'upper_landing'
          ? [{ hx: 0.76, hy: 5.60 }, { hx: 0.76, hy: 8.05 }]
          : [{ hx: 1.75, hy: 8.42 }]
        : [{ hx: 1.02, hy: 5.55 }, { hx: 1.02, hy: 7.55 }];
      lightSpots.forEach((spot, index) => point(`${id}-light-${index + 1}`, 'light', spot.hx, spot.hy, 'L', room.name, 'L1', 'Stair / landing light point'));
      point(`${id}-2way`, 'switch', upper ? Math.min(room.x1 - 0.18, 3.20) : 1.15, upper ? Math.min(room.y1 - 0.2, c.hy) : 4.95, '2W', room.name, 'L1', 'Two-way stair switch at landing');
      return;
    }

    if (id === 'dining' || id === 'upper_lounge') {
      addLightFan(room);
      addSwitch(room, id);
      addSocket(`${id}-socket-a`, room.x1 - 0.18, c.hy - 0.65, '6A', room.name, 'P1');
      addSocket(`${id}-socket-b`, room.x1 - 0.18, c.hy + 0.65, '6A', room.name, 'P1');
      return;
    }

    if (id === 'kitchen') {
      addLight(room, id);
      addSwitch(room, id, 'entry');
      const fridge = getFurniture('f_fridge');
      const hob = getFurniture('f_kitchen_hob');
      const sink = getFurniture('f_kitchen_sink');
      const prep = getFurniture('f_kitchen_prep');
      if (fridge) point('kitchen-fridge', 'dedicated', fridge.hx, fridge.hy, 'FR', room.name, 'P3', 'Dedicated refrigerator socket');
      if (hob) {
        point('kitchen-cooker', 'dedicated', hob.hx, hob.hy, '20A', room.name, 'P3', 'Cooker circuit; confirm appliance rating before installation');
        point('kitchen-hood', 'socket', hob.hx, hob.hy + (hob.hy > c.hy ? -0.40 : 0.40), '6A', room.name, 'P2', 'Cooker-hood supply point');
      }
      const counterTargets = [sink, prep].filter(Boolean);
      counterTargets.forEach((item, index) => {
        addSocket(`kitchen-counter-${index + 1}`, item.hx, item.hy, index ? '16A' : '6A', room.name, 'P2', 'Countertop appliance socket; locate clear of sink and hob');
      });
      addSocket('kitchen-counter-spare', c.hx, c.hy + (c.hy > 11.8 ? -0.55 : 0.55), '6A', room.name, 'P2', 'General countertop socket');
      return;
    }

    if (id === 'laundry_storage') {
      addLight(room, id);
      addSwitch(room, id, 'entry');
      const laundry = getFurniture('f_laundry_set');
      const x = laundry?.hx ?? c.hx;
      const y = laundry?.hy ?? c.hy;
      point('laundry-washer', 'dedicated', x, y, 'WM', room.name, 'P3', 'Dedicated 16A washing-machine circuit with RCD protection');
      addSocket('laundry-general', room.x1 - 0.16, room.y0 + 0.25, '6A', room.name, 'P1', 'Storage / iron socket');
      return;
    }

    if (id === 'upper_linen') {
      addLight(room, id);
      addSocket(`${id}-socket`, room.x1 - 0.15, c.hy, '6A', room.name, 'P1');
      return;
    }

    addLight(room, id);
  });

  const circuitInfo = [
    { id: 'L1', label: 'L1 · Lights, fans, switches', color: '#dc2626', busX: 0.38 },
    { id: 'P1', label: 'P1 · General sockets and data', color: '#2563eb', busX: 0.18 },
    { id: 'P2', label: 'P2 · Kitchen counter outlets', color: '#d97706', busX: kitchenBusX },
    { id: 'P3', label: 'P3 · Dedicated 16A / AC / appliance', color: '#7c3aed', busX: kitchenBusX + (kitchenBusX > 0 ? -0.24 : 0.24) },
    { id: 'D1', label: 'D1 · Low-voltage data', color: '#0891b2', busX: 0.62 },
  ].filter((circuit) => points.some((item) => item.circuit === circuit.id));

  const activePanel = points.find((item) => item.type === 'panel') || panel;
  return { floor, points, circuitInfo, panel: activePanel, maxY, isUpper: upper };
}
