export type PageRoute = '/' | '/about' | '/services' | '/products' | '/contact';

export const BUSINESS_INFO = {
  name: 'Rahelu Plumbing & Heating Ltd.',
  shortName: 'Rahelu Plumbing & Heating',
  foundedYear: 1996,
  founders: 'Malkit & Mukesh Rahelu',
  addressLine1: 'Unit #111 - 8299 129 Street',
  addressLine2: 'Surrey, BC V3W 0A6, Canada',
  fullAddress: 'Unit #111, 8299 129 Street, Surrey, BC V3W 0A6, Canada',
  mainPhone: '604-597-0004',
  mainPhoneHref: 'tel:+16045970004',
  fax: '604-597-0043',
  email: 'm_rahelu@hotmail.com',
  emailHref: 'mailto:m_rahelu@hotmail.com',
  hours: [
    { day: 'Monday – Saturday', time: '8:00 AM – 6:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
  afterHoursNote:
    'Outside regular office hours, direct leadership cell numbers are listed on our Contact page for urgent service enquiries.',
  social: {
    instagram: 'https://www.instagram.com/raheluplumbing_/',
    facebook: 'https://www.facebook.com/2309341999280794',
  },
  assets: {
    logoBlue: '/assets/images/rahelu-plumbing/brand-identity/rahelu-logo-blue.png',
    logoWhite: '/assets/images/rahelu-plumbing/brand-identity/rahelu-logo-white.png',
    dropEmblem: '/assets/images/rahelu-plumbing/brand-identity/rahelu-drop-emblem.png',
    bbbRating: '/assets/images/rahelu-plumbing/brand-identity/bbb-rating.png',
    bbbSeal: '/assets/images/rahelu-plumbing/brand-identity/bbb-seal.png',
    fleetTruckHero: '/assets/images/rahelu-plumbing/vehicles-and-hero/rahelu-sign-photo.jpg',
    raheluMainPic: '/assets/images/rahelu-plumbing/vehicles-and-hero/rahelu-main-pic.jpg',
    aboutPicture: '/assets/images/rahelu-plumbing/vehicles-and-hero/about-picture.jpg',
    servicesPic: '/assets/images/rahelu-plumbing/vehicles-and-hero/services-pic.jpg',
    productsHeader: '/assets/images/rahelu-plumbing/vehicles-and-hero/products-header.jpg',
    contactHeader: '/assets/images/rahelu-plumbing/vehicles-and-hero/contact-header.jpg',
    bathtubInterior: '/assets/images/rahelu-plumbing/vehicles-and-hero/bathtub-interior.jpg',
    basinInterior: '/assets/images/rahelu-plumbing/vehicles-and-hero/basin-interior.jpg',
    tapInterior: '/assets/images/rahelu-plumbing/vehicles-and-hero/tap-interior.jpg',
    constructionSite: '/assets/images/rahelu-plumbing/vehicles-and-hero/construction-site.jpg',
    showroomHero: '/src/assets/images/showroom_luxury_bath_1797409194721.jpg',
    serviceHeatingImg: '/src/assets/images/service_heating_boiler_1797409194139.jpg',
    serviceGasImg: '/src/assets/images/service_gas_mechanical_1797409193488.jpg',
    serviceSprinklerImg: '/src/assets/images/service_fire_sprinkler_1797409194220.jpg',
    serviceVentilationImg: '/src/assets/images/service_hvac_ventilation_1797409194742.jpg',
  },
};

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  phone: string;
  phoneHref: string;
  focus: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Malkit Rahelu',
    initials: 'MR',
    role: 'President & Co-Founder',
    phone: '604-518-5400',
    phoneHref: 'tel:+16045185400',
    focus: 'Co-founded Rahelu Plumbing & Heating Ltd. in 1996. Leads commercial contracts, multi-family developments, and quality standards across Surrey and the Lower Mainland.',
  },
  {
    name: 'Mukesh Rahelu',
    initials: 'MR',
    role: 'Director & Co-Founder',
    phone: '604-728-3984',
    phoneHref: 'tel:+16047283984',
    focus: 'Co-founded Rahelu Plumbing & Heating Ltd. in 1996. Directs field operations, gas-fitting & heating installations, and contractor coordination.',
  },
  {
    name: 'Sunny Rahelu',
    initials: 'SR',
    role: 'Manager',
    phone: '778-223-2542',
    phoneHref: 'tel:+17782232542',
    focus: 'Coordinates residential & townhouse projects, rough-in scheduling, and client project estimates across Surrey and surrounding communities.',
  },
  {
    name: 'Sharmila Nandani',
    initials: 'SN',
    role: 'Manager',
    phone: '778-995-3657',
    phoneHref: 'tel:+17789953657',
    focus: 'Manages showroom enquiries, wholesale & retail plumbing supply orders, product availability, and customer service dispatch.',
  },
];

export interface BrandPartner {
  name: string;
  logo: string;
  category: string;
}

export const VERIFIED_BRANDS: BrandPartner[] = [
  { name: 'Kohler', logo: '/assets/images/rahelu-plumbing/brands/kohler.png', category: 'Kitchen & Bath Fixtures' },
  { name: 'Hansgrohe', logo: '/assets/images/rahelu-plumbing/brands/hansgrohe.png', category: 'Showers & Faucets' },
  { name: 'Riobel', logo: '/assets/images/rahelu-plumbing/brands/riobel.png', category: 'Canadian Architectural Brassware' },
  { name: 'American Standard', logo: '/assets/images/rahelu-plumbing/brands/american-standard.png', category: 'Sanitaryware & Fixtures' },
  { name: 'TOTO', logo: '/assets/images/rahelu-plumbing/brands/toto.png', category: 'High-Efficiency Toilets' },
  { name: 'Brizo', logo: '/assets/images/rahelu-plumbing/brands/brizo.png', category: 'Luxury Bath Hardware' },
  { name: 'GROHE', logo: '/assets/images/rahelu-plumbing/brands/grohe.png', category: 'Thermostatic Valves & Faucets' },
  { name: 'DURAVIT', logo: '/assets/images/rahelu-plumbing/brands/duravit.png', category: 'Ceramic Basins & Baths' },
  { name: 'Moen', logo: '/assets/images/rahelu-plumbing/brands/moen.png', category: 'Faucets & Rough-In Valves' },
  { name: 'Delta', logo: '/assets/images/rahelu-plumbing/brands/delta.png', category: 'Kitchen & Bath Solutions' },
];

export interface ServiceDivision {
  id: string;
  index: string;
  name: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  isAuthenticSitePhoto: boolean;
  scopes: string[];
  sectors: string[];
  ctaLabel: string;
}

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'plumbing',
    index: '01',
    name: 'Plumbing',
    headline: 'Complete Plumbing Solutions.',
    summary:
      'From new custom residences and multi-unit townhouses to commercial tenant improvements and industrial piping, our team handles projects of every scale with proven materials and clean execution.',
    image: BUSINESS_INFO.assets.constructionSite,
    imageAlt: 'New construction PEX and ABS plumbing rough-in framing installed cleanly inside timber walls',
    isAuthenticSitePhoto: true,
    scopes: [
      'New construction rough-in & finishing',
      'Full home & bathroom renovations',
      'Townhouse & multi-family plumbing',
      'Commercial & industrial water/drain lines',
      'Fixture replacements, leaks & repairs',
    ],
    sectors: ['Residential', 'Commercial', 'Industrial'],
    ctaLabel: 'Book a Plumbing Estimate',
  },
  {
    id: 'heating',
    index: '02',
    name: 'Heating',
    headline: 'Comfort Starts With Reliable Heating.',
    summary:
      'Full-service water heater, furnace, and hydronic boiler installation, servicing, and system replacements across both natural gas and electrical heating equipment.',
    image: BUSINESS_INFO.assets.serviceHeatingImg,
    imageAlt: 'Architectural illustration of a modern stainless condensing boiler room and copper hydronic manifolds',
    isAuthenticSitePhoto: false,
    scopes: [
      'Tank & tankless water heater installation',
      'High-efficiency furnace installation & service',
      'Hydronic boiler systems & replacements',
      'Natural gas & electrical heating equipment',
      'Preventative mechanical tune-ups',
    ],
    sectors: ['Residential', 'Commercial'],
    ctaLabel: 'Schedule Heating Service',
  },
  {
    id: 'gas',
    index: '03',
    name: 'Gas Fitting',
    headline: 'Professional Gas & Mechanical Services.',
    summary:
      'Domestic and commercial gas-fitting services covering natural gas and propane piping systems, appliance hookups, pressure regulators, and code-compliant fittings.',
    image: BUSINESS_INFO.assets.serviceGasImg,
    imageAlt: 'Architectural illustration of black iron natural gas manifold piping with yellow isolation valves',
    isAuthenticSitePhoto: false,
    scopes: [
      'Domestic & commercial gas-fitting',
      'Natural gas line extensions & manifolds',
      'Propane piping systems & fittings',
      'Furnace, range & outdoor appliance connections',
      'System pressure testing & inspections',
    ],
    sectors: ['Residential', 'Commercial', 'Industrial'],
    ctaLabel: 'Request Gas-Fitting Quote',
  },
  {
    id: 'sprinkler',
    index: '04',
    name: 'Sprinkler Systems',
    headline: 'Protect Your Property With Sprinkler Systems.',
    summary:
      'Residential and commercial fire sprinkler system installations engineered to protect occupants, building structure, and long-term property value.',
    image: BUSINESS_INFO.assets.serviceSprinklerImg,
    imageAlt: 'Architectural illustration of commercial red steel fire sprinkler risers and pressure gauges',
    isAuthenticSitePhoto: false,
    scopes: [
      'Residential & townhouse fire sprinkler systems',
      'Commercial building sprinkler installations',
      'Riser rooms, valves & overhead distribution',
      'New construction fire protection rough-in',
    ],
    sectors: ['Residential', 'Commercial'],
    ctaLabel: 'Discuss Sprinkler Installation',
  },
  {
    id: 'ventilation',
    index: '05',
    name: 'Ventilation & Air Conditioning',
    headline: 'Better Air. Better Ventilation.',
    summary:
      'Installation, servicing, and maintenance for air conditioning and mechanical ventilation systems, including air duct cleaning and air filter replacement.',
    image: BUSINESS_INFO.assets.serviceVentilationImg,
    imageAlt: 'Architectural illustration of galvanized HVAC ductwork, air handling unit, and heat recovery ventilation',
    isAuthenticSitePhoto: false,
    scopes: [
      'Air conditioning installation & maintenance',
      'Ventilation system installation & balancing',
      'Ductwork servicing & air duct cleaning',
      'Scheduled air filter replacement',
    ],
    sectors: ['Residential', 'Commercial'],
    ctaLabel: 'Book Ventilation Service',
  },
];

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category:
    | 'Bath & Showers'
    | 'Plumbing Fittings'
    | 'Faucets & Fixtures'
    | 'Washroom Basins'
    | 'Toilets'
    | 'Kitchen Sinks'
    | 'Food Waste Disposals'
    | 'Range Hoods';
  summary: string;
  specs: string[];
  image: string;
  imageAlt: string;
  installOption: 'Supply Only or With Installation';
}

export const PRODUCT_CATEGORIES = [
  'All Products',
  'Bath & Showers',
  'Plumbing Fittings',
  'Faucets & Fixtures',
  'Washroom Basins',
  'Toilets',
  'Kitchen Sinks',
  'Food Waste Disposals',
  'Range Hoods',
] as const;

export const PRODUCT_CATALOG: ProductItem[] = [
  {
    id: 'sink-3219a-mb',
    sku: 'RPH:3219A MB',
    name: 'Undermount Double Kitchen Sink',
    category: 'Kitchen Sinks',
    summary:
      'Handmade R15 small-radius equal-divider double kitchen sink in satin black finish with Stone Guard undercoating.',
    specs: [
      'Overall Size: 32" x 14-3/8", 10" Deep',
      'Bowl Size: 17" x 14-3/8" · 3-1/2" Drain Opening',
      'Includes mounting clips, template & matching strainers',
    ],
    image: '/assets/images/rahelu-plumbing/products/sinks/3219a-installed-clean.jpg',
    imageAlt: 'Installed matte black undermount double kitchen sink by Rahelu Plumbing with Rahelu service van visible outside',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'faucet-81h47-mb',
    sku: '81H47-MB',
    name: 'Single-Handle Bathroom Faucet',
    category: 'Faucets & Fixtures',
    summary:
      'Architectural matte-black single-handle lavatory faucet crafted from lead-free brass with ceramic disc cartridge.',
    specs: [
      'Lead-Free Brass Body · Matte Black Finish',
      'Durable Ceramic Cartridge · 304 Stainless Supply Lines',
      'cUPC NSF61-9 & AB1953 Certified',
    ],
    image: '/assets/images/rahelu-plumbing/products/faucets/81h47-clean.jpg',
    imageAlt: 'Matte black single-handle bathroom faucet model 81H47-MB',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'faucet-81h04-chr',
    sku: '81H04-CHR',
    name: 'Polished Chrome Lavatory Faucet',
    category: 'Faucets & Fixtures',
    summary:
      'Clean-lined polished chrome bathroom faucet suited for residential renovations and multi-unit townhouse packages.',
    specs: [
      'Polished Chrome Finish · Lead-Free Brass',
      'Ceramic Valve Cartridge & Braided Supply Lines',
      'Available in retail and contractor bulk quantities',
    ],
    image: '/assets/images/rahelu-plumbing/products/faucets/81h04-clean.jpg',
    imageAlt: 'Polished chrome bathroom faucet model 81H04-CHR',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'toilet-c-2620',
    sku: 'C-2620',
    name: 'One-Piece Compact Elongated Toilet',
    category: 'Toilets',
    summary:
      'Vitreous china skirted one-piece toilet with chair-height 16-1/2" bowl rim and antimicrobial stain-resistant glaze.',
    specs: [
      '1.28 GPF (4.8 L) High-Efficiency Siphon-Jet Flush',
      '12" (305mm) Rough-In · Silent-Close Quick-Release Seat',
      'EPA WaterSense, cUPC, CSA B45.1 & ADA Compliant',
    ],
    image: '/assets/images/rahelu-plumbing/products/toilets/c-2620-lifestyle-clean.jpg',
    imageAlt: 'Installed white one-piece elongated toilet C-2620 in modern tiled bathroom',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'shower-kit-multi',
    sku: 'RPH-SHOWER-SERIES',
    name: 'Custom Multi-Function Shower Systems',
    category: 'Bath & Showers',
    summary:
      'Complete ceiling-mount rain showerhead, handheld wand, diverter trim, and body spray packages for custom showers.',
    specs: [
      'Square & Round Rain Head Configurations',
      'Pressure-Balance & Thermostatic Valve Trims',
      'Paired with acrylic shower bases & freestanding tubs',
    ],
    image: '/assets/images/rahelu-plumbing/products/bath-showers/shower-kit-left-clean.png',
    imageAlt: 'Custom tiled walk-in shower with ceiling rain showerhead and body jets supplied by Rahelu',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'shower-wall-arm',
    sku: 'RPH-SHOWER-WALL',
    name: 'Architectural Wall-Arm Rain Shower Kit',
    category: 'Bath & Showers',
    summary:
      'Wall-mounted square rainfall shower system with slide-bar hand shower and dual body sprays in polished chrome.',
    specs: [
      'Wall-Arm Rain Head + Slide-Bar Handset',
      'Integrated Rough-In Mixing Valve Options',
      'Ideal for custom homes & bathroom remodels',
    ],
    image: '/assets/images/rahelu-plumbing/products/bath-showers/shower-kit-right-clean.png',
    imageAlt: 'Polished chrome wall-arm rainfall shower kit and hand shower installed on marble tile',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'basin-bwy10-124',
    sku: 'BWY10-124',
    name: 'Frosted Tempered Glass Vessel Basin',
    category: 'Washroom Basins',
    summary:
      'Sculptural frosted glass countertop basin alongside ceramic undermount and vessel washroom basins.',
    specs: [
      'Countertop Vessel Mounting',
      'Compatible with Tall Vessel Lavatory Faucets',
      'Full selection of ceramic & glass basins at our Surrey showroom',
    ],
    image: '/assets/images/rahelu-plumbing/products/basins/basin-clean.png',
    imageAlt: 'Frosted glass countertop washroom basin with chrome tall vessel faucet',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'fittings-pex-brass',
    sku: 'PEX-F1807 / F2098',
    name: 'Lead-Free Brass PEX Fittings & Valves',
    category: 'Plumbing Fittings',
    summary:
      'Full contractor inventory of PEX couplings, tees, male & female adapters, elbows, drop-ear 90s, ball valves, and test plugs.',
    specs: [
      'UPC / CSA Certified Brass PEX Crimp Fittings',
      'Angle & Straight Stops (With & Without Drain)',
      '1" Sweat Pump Isolation Valves with Flange',
    ],
    image: '/assets/images/rahelu-plumbing/products/fittings/pex-fittings-clean.png',
    imageAlt: 'Lead-free brass PEX couplings, adapters, tees, and drop-ear elbows stocked by Rahelu',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'fittings-abs-dwv',
    sku: 'ABS-DWV-SYSTEM',
    name: 'ABS Drainage, Waste & Vent Fittings',
    category: 'Plumbing Fittings',
    summary:
      'Complete range of ABS 90° and 45° elbows, sanitary tees, wyes, P-traps, cleanouts, couplings, and closet flanges.',
    specs: [
      'Full Residential & Commercial DWV Sizes',
      'Closet Flanges, Cleanout Tees & Test Caps',
      'Wholesale contractor pricing available',
    ],
    image: '/assets/images/rahelu-plumbing/products/fittings/abs-fittings-clean.png',
    imageAlt: 'Black ABS drainage elbows, tees, wyes, P-traps, and closet flanges stocked by Rahelu',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'disposal-bh91',
    sku: 'RPH: BH91 3/4 HP',
    name: 'Bone-Hammer Food Waste Disposer',
    category: 'Food Waste Disposals',
    summary:
      '3/4 HP permanent-magnet food waste disposer engineered with stainless steel grind ring, swivel impellers, and full sound shell.',
    specs: [
      '3/4 HP · 4000 RPM Permanent Magnet Motor',
      'Stainless Steel Grind Ring, Turntable & Armature Shaft',
      'Full Sound Shell · Manual Reset Circuit Protector',
    ],
    image: '/assets/images/rahelu-plumbing/products/disposals/bh91-clean.jpg',
    imageAlt: 'BH91 3/4 HP food waste disposer unit stocked by Rahelu Plumbing & Heating',
    installOption: 'Supply Only or With Installation',
  },
  {
    id: 'range-hood-sg8202',
    sku: 'SG-8202',
    name: '36" Wall-Mount Stainless Range Hood',
    category: 'Range Hoods',
    summary:
      '700 CFM stainless steel & black glass wall-mount range hood with 3-speed soft-touch controls and dishwasher-safe baffle filters.',
    specs: [
      '36-Inch Wall-Mount Cabinet Profile',
      '700 CFM Air Capacity · 3-Speed Touch Control',
      '2 x 2W LED Lamps · Stainless Baffle Filters',
    ],
    image: '/assets/images/rahelu-plumbing/products/range-hoods/sg-8202-clean.jpg',
    imageAlt: 'SG-8202 36-inch wall-mount stainless steel range hood with touch control panel',
    installOption: 'Supply Only or With Installation',
  },
];
