/**
 * Sample automotive spare parts catalog (DEMO DATA).
 * All prices, SKUs, and specifications below are illustrative placeholders
 * stored in an easily editable TypeScript array.
 */

export type CategoryId =
  | 'engine-parts'
  | 'brake-systems'
  | 'suspension-steering'
  | 'filters'
  | 'electrical-components'
  | 'transmission-parts'
  | 'cooling-systems'
  | 'body-parts'
  | 'automotive-accessories';

export type AvailabilityStatus = 'In Stock' | 'Low Stock' | 'Order on Request';

export type VisualSource =
  | { type: 'photo'; src: string }
  | { type: 'schematic'; variant: 'transmission' | 'cooling' | 'body' | 'accessories' };

export interface ProductCategory {
  id: CategoryId;
  name: string;
  description: string;
  visual: VisualSource;
}

export interface ProductItem {
  id: string;
  name: string;
  sku: string;
  partNumber: string;
  category: CategoryId;
  categoryLabel: string;
  brand: string;
  compatibleVehicles: string[];
  priceUsd: number;
  availability: AvailabilityStatus;
  shortDescription: string;
  specs: { label: string; value: string }[];
  visual: VisualSource;
  featured?: boolean;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_auto_parts_1798295613261.jpg';

const IMG_ENGINE = '/src/assets/images/part_engine_piston_1798295612372.jpg';
const IMG_BRAKE = '/src/assets/images/part_brake_system_1798295611664.jpg';
const IMG_SUSPENSION = '/src/assets/images/part_suspension_strut_1798295612256.jpg';
const IMG_FILTERS = '/src/assets/images/part_filters_set_1798295613077.jpg';
const IMG_ELECTRICAL = '/src/assets/images/part_electrical_alternator_1798295612618.jpg';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'engine-parts',
    name: 'Engine Parts',
    description: 'Pistons, rings, connecting rods, gaskets, timing kits, and internal assemblies.',
    visual: { type: 'photo', src: IMG_ENGINE },
  },
  {
    id: 'brake-systems',
    name: 'Brake Systems',
    description: 'Ventilated rotors, ceramic brake pads, calipers, drums, and master cylinders.',
    visual: { type: 'photo', src: IMG_BRAKE },
  },
  {
    id: 'suspension-steering',
    name: 'Suspension & Steering',
    description: 'Gas struts, coil springs, control arms, tie rod ends, and ball joints.',
    visual: { type: 'photo', src: IMG_SUSPENSION },
  },
  {
    id: 'filters',
    name: 'Filters',
    description: 'Oil, engine air, cabin, and inline fuel filtration assemblies.',
    visual: { type: 'photo', src: IMG_FILTERS },
  },
  {
    id: 'electrical-components',
    name: 'Electrical Components',
    description: 'Alternators, starter motors, ignition coils, spark plugs, and sensors.',
    visual: { type: 'photo', src: IMG_ELECTRICAL },
  },
  {
    id: 'transmission-parts',
    name: 'Transmission Parts',
    description: 'Clutch kits, flywheels, CV joints, gearbox mounts, and seals.',
    visual: { type: 'schematic', variant: 'transmission' },
  },
  {
    id: 'cooling-systems',
    name: 'Cooling Systems',
    description: 'Radiators, water pumps, thermostats, fan shrouds, and coolant hoses.',
    visual: { type: 'schematic', variant: 'cooling' },
  },
  {
    id: 'body-parts',
    name: 'Body Parts',
    description: 'Headlamps, bumpers, wing mirrors, fenders, and exterior trim panels.',
    visual: { type: 'schematic', variant: 'body' },
  },
  {
    id: 'automotive-accessories',
    name: 'Automotive Accessories',
    description: 'Wiper blades, floor liners, towing gear, bulbs, and care essentials.',
    visual: { type: 'schematic', variant: 'accessories' },
  },
];

export const SAMPLE_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-01',
    name: 'Forged Piston & Ring Kit (Standard Bore)',
    sku: 'IAP-ENG-1042',
    partNumber: '13101-0T040-D',
    category: 'engine-parts',
    categoryLabel: 'Engine Parts',
    brand: 'Toyota',
    compatibleVehicles: ['Corolla 1.8L (2014–2021)', 'Auris 1.8L', 'RAV4 Petrol'],
    priceUsd: 148.0,
    availability: 'In Stock',
    shortDescription: 'Precision-machined aluminum alloy piston kit including full compression and oil control ring set with wrist pins.',
    specs: [
      { label: 'Bore Diameter', value: '80.5 mm (STD)' },
      { label: 'Material', value: '4032 Forged Aluminum' },
      { label: 'Includes', value: 'Piston, Rings, Pin & Connecting Rod' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_ENGINE },
    featured: true,
  },
  {
    id: 'prod-02',
    name: 'Cross-Drilled Front Brake Rotor & Ceramic Pad Set',
    sku: 'IAP-BRK-2108',
    partNumber: '43512-02330-D',
    category: 'brake-systems',
    categoryLabel: 'Brake Systems',
    brand: 'Toyota / Honda',
    compatibleVehicles: ['Corolla Altis (2015–2022)', 'Civic 1.8L (2016–2021)'],
    priceUsd: 124.5,
    availability: 'In Stock',
    shortDescription: 'Ventilated cast-iron front disc rotor paired with low-dust ceramic brake pads for consistent thermal dissipation.',
    specs: [
      { label: 'Rotor Diameter', value: '275 mm Ventilated' },
      { label: 'Pad Compound', value: 'Low-Copper Ceramic' },
      { label: 'Position', value: 'Front Axle' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_BRAKE },
    featured: true,
  },
  {
    id: 'prod-03',
    name: 'Front Gas Shock Strut & Lower Control Arm Assembly',
    sku: 'IAP-SUS-3015',
    partNumber: '48510-09Z10-D',
    category: 'suspension-steering',
    categoryLabel: 'Suspension & Steering',
    brand: 'Suzuki / Toyota',
    compatibleVehicles: ['Swift 1.2L–1.5L', 'Yaris Sedan', 'Vitz (2012–2020)'],
    priceUsd: 162.0,
    availability: 'In Stock',
    shortDescription: 'Nitrogen-charged twin-tube strut with tempered coil spring matched to a forged aluminum lower control arm and ball joint.',
    specs: [
      { label: 'Damping Type', value: 'Pressurized Gas Strut' },
      { label: 'Arm Construction', value: 'Forged Aluminum Alloy' },
      { label: 'Position', value: 'Front Left / Right' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_SUSPENSION },
    featured: true,
  },
  {
    id: 'prod-04',
    name: 'Complete Engine Service Filter Pack (3-Piece)',
    sku: 'IAP-FLT-4009',
    partNumber: '90915-YZZF2-PK',
    category: 'filters',
    categoryLabel: 'Filters',
    brand: 'Toyota / Daihatsu',
    compatibleVehicles: ['Corolla (2010–2023)', 'Fortuner Petrol', 'Hilux 2.7L'],
    priceUsd: 34.0,
    availability: 'In Stock',
    shortDescription: 'Routine maintenance kit combining a pleated cellulose air filter, spin-on oil filter, and sealed metallic fuel filter.',
    specs: [
      { label: 'Kit Contents', value: 'Air + Oil + Fuel Filter' },
      { label: 'Filtration Rating', value: 'Down to 20 microns (oil)' },
      { label: 'Service Interval', value: '10,000 km standard' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_FILTERS },
    featured: true,
  },
  {
    id: 'prod-05',
    name: '12V 110A High-Output Alternator & Iridium Plug Kit',
    sku: 'IAP-ELC-5112',
    partNumber: '27060-0T130-D',
    category: 'electrical-components',
    categoryLabel: 'Electrical Components',
    brand: 'Honda / Toyota',
    compatibleVehicles: ['Civic Turbo (2017–2022)', 'Accord 2.0L', 'Camry 2.5L'],
    priceUsd: 215.0,
    availability: 'Low Stock',
    shortDescription: 'Brushed aluminum 110-amp serpentine alternator with internal voltage regulator, bundled with iridium-tip spark plugs.',
    specs: [
      { label: 'Output Rating', value: '12V / 110A' },
      { label: 'Pulley Type', value: '6-Groove Serpentine' },
      { label: 'Plug Tip', value: '0.6 mm Laser Iridium' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_ELECTRICAL },
    featured: true,
  },
  {
    id: 'prod-06',
    name: 'Heavy-Duty Clutch Plate, Pressure Plate & Bearing Kit',
    sku: 'IAP-TRN-6021',
    partNumber: '31210-0K240-D',
    category: 'transmission-parts',
    categoryLabel: 'Transmission Parts',
    brand: 'Toyota',
    compatibleVehicles: ['Hilux Revo 2.8L', 'Fortuner Diesel', 'Hiace Commuter'],
    priceUsd: 248.0,
    availability: 'In Stock',
    shortDescription: 'Complete manual transmission clutch assembly built with high-torque friction facing and heat-treated diaphragm springs.',
    specs: [
      { label: 'Outer Diameter', value: '275 mm' },
      { label: 'Spline Count', value: '21 Teeth' },
      { label: 'Includes', value: 'Disc, Cover, Release Bearing' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'transmission' },
    featured: true,
  },
  {
    id: 'prod-07',
    name: 'Dual-Core Aluminum Radiator Assembly',
    sku: 'IAP-CLG-7014',
    partNumber: '16400-0P260-D',
    category: 'cooling-systems',
    categoryLabel: 'Cooling Systems',
    brand: 'Nissan / Toyota',
    compatibleVehicles: ['Patrol', 'Land Cruiser Prado', 'Sunny / Almera'],
    priceUsd: 179.0,
    availability: 'In Stock',
    shortDescription: 'TIG-welded aluminum core radiator with reinforced polymer end tanks engineered for high ambient operating climates.',
    specs: [
      { label: 'Core Rows', value: 'Dual-Core Aluminum' },
      { label: 'Inlet / Outlet', value: '35 mm' },
      { label: 'Transmission Cooler', value: 'Integrated Oil Loop' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'cooling' },
  },
  {
    id: 'prod-08',
    name: 'LED Projector Headlamp Assembly (Pair)',
    sku: 'IAP-BDY-8052',
    partNumber: '81110-02M40-D',
    category: 'body-parts',
    categoryLabel: 'Body Parts',
    brand: 'Hyundai / Kia',
    compatibleVehicles: ['Elantra (2019–2023)', 'Sportage (2019–2022)'],
    priceUsd: 295.0,
    availability: 'Order on Request',
    shortDescription: 'Direct-fit composite housing headlamp pair with UV-coated polycarbonate lens and integrated daytime running light strip.',
    specs: [
      { label: 'Beam Type', value: 'Bi-LED Projector' },
      { label: 'Lens Material', value: 'UV-Coated Polycarbonate' },
      { label: 'Fitment', value: 'OE Mounting Points' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'body' },
  },
  {
    id: 'prod-09',
    name: 'All-Weather Beam Wiper Blades & Interior Mat Set',
    sku: 'IAP-ACC-9011',
    partNumber: 'ACC-KIT-2416-D',
    category: 'automotive-accessories',
    categoryLabel: 'Automotive Accessories',
    brand: 'Universal / Multi-Fit',
    compatibleVehicles: ['Sedans', 'Hatchbacks', 'Compact SUVs'],
    priceUsd: 46.5,
    availability: 'In Stock',
    shortDescription: 'Frameless silicone-edge wiper blades paired with heavy-duty trim-to-fit rubber cabin liners for daily protection.',
    specs: [
      { label: 'Wiper Sizes', value: '24" Driver / 16" Passenger' },
      { label: 'Mat Material', value: 'Odorless TPE Rubber' },
      { label: 'Pieces', value: '2 Blades + 4 Floor Liners' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'accessories' },
  },
  {
    id: 'prod-10',
    name: 'Cylinder Head Overhaul Gasket Kit',
    sku: 'IAP-ENG-1088',
    partNumber: '04111-37095-D',
    category: 'engine-parts',
    categoryLabel: 'Engine Parts',
    brand: 'Honda',
    compatibleVehicles: ['Civic 1.5L / 1.8L', 'CR-V 2.0L', 'City 1.5L'],
    priceUsd: 89.0,
    availability: 'In Stock',
    shortDescription: 'Multi-layer steel head gasket kit complete with valve stem seals, intake/exhaust manifold gaskets, and O-rings.',
    specs: [
      { label: 'Head Gasket', value: '3-Layer MLS Steel' },
      { label: 'Temperature Rating', value: 'Up to 320 °C' },
      { label: 'Pack Type', value: 'Complete Top-End Set' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_ENGINE },
  },
  {
    id: 'prod-11',
    name: 'Rear Ceramic Brake Pads & Wear Sensor Pack',
    sku: 'IAP-BRK-2145',
    partNumber: '04466-02310-D',
    category: 'brake-systems',
    categoryLabel: 'Brake Systems',
    brand: 'Nissan / Kia',
    compatibleVehicles: ['X-Trail', 'Qashqai', 'Cerato', 'Sportage'],
    priceUsd: 54.0,
    availability: 'In Stock',
    shortDescription: 'Quiet-shimmed rear disc brake pads engineered for minimal rotor wear and reliable wet-weather stopping distance.',
    specs: [
      { label: 'Position', value: 'Rear Axle' },
      { label: 'Shims', value: 'Rubberized Anti-Squeal' },
      { label: 'Set Contents', value: '4 Pads + Hardware Clips' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_BRAKE },
  },
  {
    id: 'prod-12',
    name: 'Outer Tie Rod End & Stabilizer Link Pair',
    sku: 'IAP-SUS-3064',
    partNumber: '45046-09600-D',
    category: 'suspension-steering',
    categoryLabel: 'Suspension & Steering',
    brand: 'Suzuki / Daihatsu',
    compatibleVehicles: ['Cultus', 'Alto', 'Wagon R', 'Mira'],
    priceUsd: 42.0,
    availability: 'Low Stock',
    shortDescription: 'Sealed-boot steering tie rod ends and heavy-duty sway bar end links designed to restore crisp turn-in response.',
    specs: [
      { label: 'Boot Material', value: 'Oil-Resistant Chloroprene' },
      { label: 'Finish', value: 'Zinc-Plated Anti-Corrosion' },
      { label: 'Thread Pitch', value: 'M12 × 1.25' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_SUSPENSION },
  },
  {
    id: 'prod-13',
    name: 'Activated Carbon Cabin Air Filter',
    sku: 'IAP-FLT-4051',
    partNumber: '87139-0N010-D',
    category: 'filters',
    categoryLabel: 'Filters',
    brand: 'Toyota / Lexus',
    compatibleVehicles: ['Camry', 'Corolla', 'Land Cruiser', 'RX350'],
    priceUsd: 18.5,
    availability: 'In Stock',
    shortDescription: 'Dual-stage particulate and activated charcoal HVAC cabin filter engineered to reduce dust, pollen, and traffic odors.',
    specs: [
      { label: 'Media Type', value: 'Pleated Carbon Composite' },
      { label: 'Dimensions', value: '215 × 194 × 29 mm' },
      { label: 'Recommended Change', value: 'Every 15,000 km' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'photo', src: IMG_FILTERS },
  },
  {
    id: 'prod-14',
    name: 'High-Torque Water Pump & Thermostat Housing',
    sku: 'IAP-CLG-7049',
    partNumber: '16100-09515-D',
    category: 'cooling-systems',
    categoryLabel: 'Cooling Systems',
    brand: 'Honda / Suzuki',
    compatibleVehicles: ['Civic (2012–2020)', 'HR-V', 'Vitara 1.6L'],
    priceUsd: 78.0,
    availability: 'In Stock',
    shortDescription: 'Die-cast aluminum coolant pump with balanced steel impeller, silicone gasket, and calibrated 82 °C thermostat.',
    specs: [
      { label: 'Opening Temp', value: '82 °C' },
      { label: 'Impeller', value: 'Stamped Stainless Steel' },
      { label: 'Housing', value: 'Die-Cast Aluminum' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'cooling' },
  },
  {
    id: 'prod-15',
    name: 'Outer CV Joint & Drive Axle Boot Kit',
    sku: 'IAP-TRN-6078',
    partNumber: '43410-02A00-D',
    category: 'transmission-parts',
    categoryLabel: 'Transmission Parts',
    brand: 'Mitsubishi / Nissan',
    compatibleVehicles: ['Lancer', 'Pajero', 'Sunny', 'Tiida'],
    priceUsd: 68.5,
    availability: 'Order on Request',
    shortDescription: 'Induction-hardened constant velocity joint complete with molybdenum grease sachet, stainless clamps, and ribbed boot.',
    specs: [
      { label: 'Spline Spec', value: '26 Outer / 23 Inner' },
      { label: 'ABS Ring', value: '48-Tooth Integrated' },
      { label: 'Grease Included', value: '90g Molybdenum Disulfide' },
      { label: 'Data Notice', value: 'Demo Catalog Entry' },
    ],
    visual: { type: 'schematic', variant: 'transmission' },
  },
];

export function formatPrice(priceUsd: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(priceUsd);
}
