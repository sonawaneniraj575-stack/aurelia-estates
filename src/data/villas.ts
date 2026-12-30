export interface FloorplanRoom {
  id: string;
  code: string;
  name: string;
  area: string;
  material: string;
  x: number;
  y: number;
  w: number;
  h: number;
  isPool?: boolean;
  isTerrace?: boolean;
}

export interface FloorplanLevel {
  id: string;
  label: string;
  elevation: string;
  netArea: string;
  summary: string;
  rooms: FloorplanRoom[];
}

export interface VillaData {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  location: string;
  coordinates: string;
  elevation: string;
  orientation: string;
  image: string;
  price: string;
  status: string;
  internalArea: string;
  terraceArea: string;
  plotArea: string;
  suites: number;
  poolSpec: string;
  ceilingHeight: string;
  completion: string;
  architectNote: string;
  blueprintCode: string;
  blueprintDatum: string;
  levels: FloorplanLevel[];
}

export interface MaterialStudy {
  id: string;
  index: string;
  name: string;
  origin: string;
  finish: string;
  role: string;
  swatchHex: string;
  note: string;
}

export const VILLAS: VillaData[] = [
  {
    id: 'solis',
    index: '01',
    name: 'Villa Solis',
    subtitle: 'East Headland Pavilion',
    location: 'Cape Sounion Ridge',
    coordinates: '37.6502° N · 24.0246° E',
    elevation: '118 M ASL',
    orientation: 'South-East · 142°',
    image: '/images/villa-solis.jpg',
    price: '€18,400,000',
    status: 'Private Allocation',
    internalArea: '1,180 m²',
    terraceArea: '640 m²',
    plotArea: '4,850 m²',
    suites: 5,
    poolSpec: '28m Cantilevered Saltwater Basin',
    ceilingHeight: '4.6 m Clear Span',
    completion: 'Q2 2027',
    architectNote:
      'Anchored directly into pale stratified limestone, Villa Solis projects eleven meters beyond the cliff lip as a singular travertine plane. Morning light enters through frameless bronze pocket glazing and dissolves across honed stone reflection pools.',
    blueprintCode: 'AE-01-EH',
    blueprintDatum: '+118.40 / 1:100',
    levels: [
      {
        id: 'solis-l0',
        label: 'Level 00 · Cliff',
        elevation: '+114.20 m',
        netArea: '390 m²',
        summary: 'Carved directly into native bedrock: thermal stone hammam, wine vault, private arrival gallery, and staff quarters.',
        rooms: [
          { id: 's0-1', code: '00.1', name: 'Subterranean Wine Vault', area: '68 m²', material: 'Smoked Oak & Raw Limestone', x: 5, y: 12, w: 28, h: 38 },
          { id: 's0-2', code: '00.2', name: 'Thermal Hammam & Plunge', area: '124 m²', material: 'Honed Roman Travertine', x: 35, y: 12, w: 36, h: 48 },
          { id: 's0-3', code: '00.3', name: 'Arrival Sculpture Gallery', area: '96 m²', material: 'Lime Plaster & Brass', x: 5, y: 53, w: 28, h: 34 },
          { id: 's0-4', code: '00.4', name: 'Mechanical & Service Wing', area: '102 m²', material: 'Board-Formed Concrete', x: 73, y: 12, w: 22, h: 75 },
        ],
      },
      {
        id: 'solis-l1',
        label: 'Level 01 · Living',
        elevation: '+118.40 m',
        netArea: '510 m²',
        summary: 'Primary horizon datum uniting the grand salon, monolithic dining atrium, sculptural kitchen, and cantilevered pool deck.',
        rooms: [
          { id: 's1-1', code: '01.1', name: 'Horizon Salon', area: '192 m²', material: 'Travertine Slab & Linen', x: 5, y: 10, w: 50, h: 44 },
          { id: 's1-2', code: '01.2', name: 'Dining Atrium', area: '84 m²', material: 'Fumed Oak & Alabaster', x: 57, y: 10, w: 38, h: 24 },
          { id: 's1-3', code: '01.3', name: 'Chef Scullery & Pantry', area: '72 m²', material: 'Brushed Brass & Stone', x: 57, y: 36, w: 38, h: 18 },
          { id: 's1-4', code: '01.4', name: 'Cantilevered Pool Deck', area: '260 m²', material: 'Flamed Travertine', x: 5, y: 56, w: 58, h: 32, isTerrace: true },
          { id: 's1-5', code: '01.5', name: 'Infinity Basin (28m)', area: '112 m²', material: 'Basalt Mosaic', x: 65, y: 56, w: 30, h: 32, isPool: true },
        ],
      },
      {
        id: 'solis-l2',
        label: 'Level 02 · Suites',
        elevation: '+123.10 m',
        netArea: '280 m²',
        summary: 'Floating upper pavilion hosting the primary coastal sanctuary and two private sea-facing guest suites.',
        rooms: [
          { id: 's2-1', code: '02.1', name: 'Primary Cliff Sanctuary', area: '118 m²', material: 'Unbleached Linen & Oak', x: 5, y: 14, w: 46, h: 52 },
          { id: 's2-2', code: '02.2', name: 'Suite II · Dawn Wing', area: '68 m²', material: 'Honed Travertine', x: 53, y: 14, w: 20, h: 52 },
          { id: 's2-3', code: '02.3', name: 'Suite III · Terrace Wing', area: '64 m²', material: 'Lime Plaster & Bronze', x: 75, y: 14, w: 20, h: 52 },
          { id: 's2-4', code: '02.4', name: 'Private Loggia Promenade', area: '115 m²', material: 'Brushed Limestone', x: 5, y: 69, w: 90, h: 18, isTerrace: true },
        ],
      },
    ],
  },
  {
    id: 'vespera',
    index: '02',
    name: 'Villa Vespera',
    subtitle: 'Basalt Ridge Sanctuary',
    location: 'North Caldera Escarpment',
    coordinates: '36.4618° N · 25.3753° E',
    elevation: '164 M ASL',
    orientation: 'West · 274°',
    image: '/images/villa-vespera.jpg',
    price: '€22,900,000',
    status: 'By Invitation',
    internalArea: '1,420 m²',
    terraceArea: '780 m²',
    plotArea: '6,200 m²',
    suites: 6,
    poolSpec: '32m Mirror Basalt Horizon Pool',
    ceilingHeight: '5.1 m Clear Span',
    completion: 'Q4 2027',
    architectNote:
      'Cut back into dark volcanic basalt, Vespera comes alive at twilight. Warm travertine soffits and concealed champagne-brass coves cast a museum stillness over a black-stone reflection pool oriented precisely toward the equinox sunset.',
    blueprintCode: 'AE-02-BR',
    blueprintDatum: '+164.15 / 1:100',
    levels: [
      {
        id: 'vespera-l0',
        label: 'Level 00 · Cliff',
        elevation: '+159.40 m',
        netArea: '480 m²',
        summary: 'Private helipad stair arrival, acoustic screening salon, volcanic thermal grotto, and collector garage for four vehicles.',
        rooms: [
          { id: 'v0-1', code: '00.1', name: 'Collector Gallery Garage', area: '164 m²', material: 'Honed Basalt Concrete', x: 5, y: 12, w: 42, h: 40 },
          { id: 'v0-2', code: '00.2', name: 'Volcanic Thermal Grotto', area: '142 m²', material: 'Cleft Basalt & Brass', x: 49, y: 12, w: 46, h: 40 },
          { id: 'v0-3', code: '00.3', name: 'Acoustic Screening Room', area: '86 m²', material: 'Smoked Walnut & Wool', x: 5, y: 55, w: 50, h: 32 },
          { id: 'v0-4', code: '00.4', name: 'Cellar & Sommelier Table', area: '88 m²', material: 'Aged Bronze & Stone', x: 57, y: 55, w: 38, h: 32 },
        ],
      },
      {
        id: 'vespera-l1',
        label: 'Level 01 · Living',
        elevation: '+164.15 m',
        netArea: '610 m²',
        summary: 'Monumental sunset reception hall flanked by a basalt mirror pool and sunken outdoor hearth.',
        rooms: [
          { id: 'v1-1', code: '01.1', name: 'Twilight Pavilion Salon', area: '245 m²', material: 'Basalt & Warm Travertine', x: 5, y: 8, w: 58, h: 44 },
          { id: 'v1-2', code: '01.2', name: 'Sunken Hearth Court', area: '110 m²', material: 'Carved Volcanic Stone', x: 65, y: 8, w: 30, h: 44, isTerrace: true },
          { id: 'v1-3', code: '01.3', name: 'Mirror Infinity Pool (32m)', area: '168 m²', material: 'Black Quartzite', x: 5, y: 55, w: 68, h: 33, isPool: true },
          { id: 'v1-4', code: '01.4', name: 'Sunset Dining Terrace', area: '140 m²', material: 'Brushed Travertine', x: 75, y: 55, w: 20, h: 33, isTerrace: true },
        ],
      },
      {
        id: 'vespera-l2',
        label: 'Level 02 · Suites',
        elevation: '+169.30 m',
        netArea: '330 m²',
        summary: 'Six private bedroom sanctuaries distributed across two offset wings guaranteeing absolute acoustic autonomy.',
        rooms: [
          { id: 'v2-1', code: '02.1', name: 'Horizon Master Suite', area: '140 m²', material: 'Raw Umber Linen & Brass', x: 5, y: 12, w: 48, h: 52 },
          { id: 'v2-2', code: '02.2', name: 'West Guest Wing (2 Suites)', area: '110 m²', material: 'Honed Stone & Oak', x: 55, y: 12, w: 40, h: 52 },
          { id: 'v2-3', code: '02.3', name: 'Cantilevered Night Deck', area: '130 m²', material: 'Basalt Pavers', x: 5, y: 67, w: 90, h: 20, isTerrace: true },
        ],
      },
    ],
  },
  {
    id: 'caldera',
    index: '03',
    name: 'Villa Caldera',
    subtitle: 'South Terrace Courtyard',
    location: 'Amalfi Limestone Spur',
    coordinates: '40.6340° N · 14.6027° E',
    elevation: '96 M ASL',
    orientation: 'South · 184°',
    image: '/images/villa-caldera.jpg',
    price: '€16,800,000',
    status: 'Available',
    internalArea: '1,090 m²',
    terraceArea: '590 m²',
    plotArea: '4,100 m²',
    suites: 4,
    poolSpec: '24m Curved Edge Sea Pool',
    ceilingHeight: '4.4 m Clear Span',
    completion: 'Q3 2027',
    architectNote:
      'Defined by a sweeping colonnade of monolithic travertine drums, Villa Caldera choreographs light and shadow across a sheltered courtyard lounge. Its curved gesture embraces the coastal breeze while preserving complete visual privacy.',
    blueprintCode: 'AE-03-ST',
    blueprintDatum: '+96.80 / 1:100',
    levels: [
      {
        id: 'caldera-l0',
        label: 'Level 00 · Cliff',
        elevation: '+92.50 m',
        netArea: '320 m²',
        summary: 'Cliff-edge garden studio, private boat-tender stair access, fitness atelier, and Mediterranean olive terrace.',
        rooms: [
          { id: 'c0-1', code: '00.1', name: 'Sculpture & Reading Studio', area: '94 m²', material: 'Limewash & Travertine', x: 5, y: 12, w: 38, h: 48 },
          { id: 'c0-2', code: '00.2', name: 'Movement & Sauna Atelier', area: '112 m²', material: 'Cedar & Honed Stone', x: 45, y: 12, w: 50, h: 48 },
          { id: 'c0-3', code: '00.3', name: 'Tender Landing Gallery', area: '114 m²', material: 'Chiseled Limestone', x: 5, y: 63, w: 90, h: 24, isTerrace: true },
        ],
      },
      {
        id: 'caldera-l1',
        label: 'Level 01 · Living',
        elevation: '+96.80 m',
        netArea: '490 m²',
        summary: 'Curved colonnade loggia framing the sunken alabaster bouclé lounge and open sea terrace.',
        rooms: [
          { id: 'c1-1', code: '01.1', name: 'Curved Colonnade Gallery', area: '150 m²', material: 'Monolithic Travertine', x: 5, y: 10, w: 90, h: 20, isTerrace: true },
          { id: 'c1-2', code: '01.2', name: 'Courtyard Salon', area: '175 m²', material: 'Alabaster Bouclé & Brass', x: 5, y: 33, w: 46, h: 52 },
          { id: 'c1-3', code: '01.3', name: 'Sunken Fire Lounge', area: '88 m²', material: 'Plaster & Limestone', x: 53, y: 33, w: 20, h: 52, isTerrace: true },
          { id: 'c1-4', code: '01.4', name: 'Curved Edge Pool (24m)', area: '108 m²', material: 'Sandstone Mosaic', x: 75, y: 33, w: 20, h: 52, isPool: true },
        ],
      },
      {
        id: 'caldera-l2',
        label: 'Level 02 · Suites',
        elevation: '+101.20 m',
        netArea: '280 m²',
        summary: 'Four luminous coastal suites arranged along a single unobstructed south-facing gallery spine.',
        rooms: [
          { id: 'c2-1', code: '02.1', name: 'Primary Colonnade Suite', area: '108 m²', material: 'Raw Linen & Travertine', x: 5, y: 12, w: 38, h: 56 },
          { id: 'c2-2', code: '02.2', name: 'Suite II · Olive Court', area: '62 m²', material: 'Lime Plaster & Oak', x: 45, y: 12, w: 24, h: 56 },
          { id: 'c2-3', code: '02.3', name: 'Suite III · Sea Horizon', area: '62 m²', material: 'Lime Plaster & Bronze', x: 71, y: 12, w: 24, h: 56 },
          { id: 'c2-4', code: '02.4', name: 'Upper Sun Veranda', area: '95 m²', material: 'Roman Travertine', x: 5, y: 71, w: 90, h: 16, isTerrace: true },
        ],
      },
    ],
  },
  {
    id: 'mirador',
    index: '04',
    name: 'Villa Mirador',
    subtitle: 'Summit Crest Residence',
    location: 'Aurelia Apex Point',
    coordinates: '36.4182° N · 25.4326° E',
    elevation: '192 M ASL',
    orientation: 'Panoramic · 215°',
    image: '/images/villa-mirador.jpg',
    price: '€26,500,000',
    status: 'Flagship Estate',
    internalArea: '1,640 m²',
    terraceArea: '920 m²',
    plotArea: '7,400 m²',
    suites: 6,
    poolSpec: '36m Dual-Aspect Lap & Horizon Pool',
    ceilingHeight: '5.8 m Double Height',
    completion: 'Q1 2028',
    architectNote:
      'Crowning the highest crest of the headland, Villa Mirador pairs a soaring double-height gallery with quiet, museum-proportioned private suites. Every sightline terminates uninterrupted in open sea and sky.',
    blueprintCode: 'AE-04-SC',
    blueprintDatum: '+192.60 / 1:100',
    levels: [
      {
        id: 'mirador-l0',
        label: 'Level 00 · Cliff',
        elevation: '+186.80 m',
        netArea: '540 m²',
        summary: 'Private funicular landing, subterranean spa pavilion, guest casita entry, and curated sculpture vault.',
        rooms: [
          { id: 'm0-1', code: '00.1', name: 'Private Funicular Arrival', area: '84 m²', material: 'Brushed Brass & Granite', x: 5, y: 12, w: 28, h: 36 },
          { id: 'm0-2', code: '00.2', name: 'Subterranean Spa Pavilion', area: '210 m²', material: 'Honed Travertine', x: 35, y: 12, w: 60, h: 36 },
          { id: 'm0-3', code: '00.3', name: 'Sculpture Archive Vault', area: '132 m²', material: 'Museum Plaster', x: 5, y: 52, w: 50, h: 35 },
          { id: 'm0-4', code: '00.4', name: 'Staff Residence Wing', area: '114 m²', material: 'Natural Oak & Stone', x: 57, y: 52, w: 38, h: 35 },
        ],
      },
      {
        id: 'mirador-l1',
        label: 'Level 01 · Living',
        elevation: '+192.60 m',
        netArea: '680 m²',
        summary: 'Double-height horizon gallery with monumental travertine hearth opening onto a 36-meter dual-aspect lap pool.',
        rooms: [
          { id: 'm1-1', code: '01.1', name: 'Double-Height Horizon Gallery', area: '290 m²', material: 'Travertine & Dark Bronze', x: 5, y: 8, w: 60, h: 46 },
          { id: 'm1-2', code: '01.2', name: 'Library & Listening Room', area: '120 m²', material: 'Smoked Oak & Linen', x: 67, y: 8, w: 28, h: 46 },
          { id: 'm1-3', code: '01.3', name: 'Dual-Aspect Lap Pool (36m)', area: '198 m²', material: 'Grey Basalt Stone', x: 5, y: 57, w: 65, h: 30, isPool: true },
          { id: 'm1-4', code: '01.4', name: 'Belvedere Crest Terrace', area: '180 m²', material: 'Flamed Limestone', x: 72, y: 57, w: 23, h: 30, isTerrace: true },
        ],
      },
      {
        id: 'mirador-l2',
        label: 'Level 02 · Suites',
        elevation: '+198.40 m',
        netArea: '420 m²',
        summary: 'Sweeping private owner floor featuring wraparound corner glass, alabaster bath pavilion, and sky terrace.',
        rooms: [
          { id: 'm2-1', code: '02.1', name: 'Apex Owner Sanctuary', area: '196 m²', material: 'Alabaster & Raw Linen', x: 5, y: 12, w: 54, h: 54 },
          { id: 'm2-2', code: '02.2', name: 'Alabaster Bath Pavilion', area: '78 m²', material: 'Carved Solid Travertine', x: 61, y: 12, w: 34, h: 54 },
          { id: 'm2-3', code: '02.3', name: '360° Sky Horizon Terrace', area: '165 m²', material: 'Honed Travertine', x: 5, y: 69, w: 90, h: 18, isTerrace: true },
        ],
      },
    ],
  },
];

export const MATERIALS: MaterialStudy[] = [
  {
    id: 'travertine',
    index: '01',
    name: 'Roman Travertine',
    origin: 'Tivoli Quarries, Italy',
    finish: 'Vein-Cut · Open-Pore Honed',
    role: 'Primary structural monolith cladding, plinth floors, and hearth walls.',
    swatchHex: '#DDD5C7',
    note: 'Selected block by block for horizontal sedimentary veining that mirrors the coastal cliff strata beneath each residence.',
  },
  {
    id: 'brass',
    index: '02',
    name: 'Brushed Champagne Brass',
    origin: 'Brescia Foundry, Italy',
    finish: 'Hand-Waxed Unlacquered Satin',
    role: 'Pivot hardware, concealed light coves, drainage reveals, and shadow-gap trims.',
    swatchHex: '#B5945B',
    note: 'Left intentionally unlacquered so the coastal air gently deepens its champagne warmth into a living heirloom patina.',
  },
  {
    id: 'oak',
    index: '03',
    name: 'Smoked European Oak',
    origin: 'Black Forest, Germany',
    finish: 'Kiln-Fumed · Raw Matte Oil',
    role: 'Bespoke millwork, acoustic wall slats, library shelving, and low architectural seating.',
    swatchHex: '#433830',
    note: 'Deepened through controlled tannin smoking rather than stain, preserving tactile open grain against smooth stone.',
  },
  {
    id: 'basalt',
    index: '04',
    name: 'Volcanic Coastal Basalt',
    origin: 'Cycladic Escarpment',
    finish: 'Cleft & Fine Water-Brushed',
    role: 'Retaining cliff walls, mirror infinity pool basins, and arrival threshold slabs.',
    swatchHex: '#252321',
    note: 'Dense geothermal stone that absorbs glare and holds quiet warmth long after sunset recedes below the horizon.',
  },
];
