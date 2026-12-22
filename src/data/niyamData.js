import { assetUrl } from '../utils/assetUrl';

export const DEMO_USER = {
  name: 'Ananya Rajesh Rathi',
  shortName: 'Ananya',
  role: 'MIT Institute of Design, Pune • B.Des Student',
  city: 'Pune, Maharashtra',
  vehicle: 'Honda Activa 6G (BS-VI)',
  plate: 'MH 12 XX 1234',
  points: 620,
  tierGoal: 700,
  tier: 'Gold Tier',
  streakDays: 12,
  safetyScore: 95,
  insurancePartner: 'Acko General Insurance',
  policyNo: 'ACKO-2W-4481-PUNE',
};

export const ACTIVE_FINE = {
  challanId: 'MH12-2026-88421',
  violation: 'Helmet chinstrap unbuckled',
  location: 'Paud Road Junction, Kothrud, Pune',
  date: '19 Dec 2026 • 09:42 AM',
  originalAmount: 1000,
  waiverPercent: 85,
  waiverAmount: 850,
  coPayAmount: 150,
  partner: 'Acko Safe-Rider Shield',
};

export const ONBOARDING_INTRO = [
  {
    id: 'digilocker',
    badge: 'INSTANT DOCS',
    title: 'Keep Every Document Ready',
    subtitle:
      'Verify your RC, Driving License, Insurance, and PUC from DigiLocker in one tap—no frantic roadside searches.',
    image: assetUrl('images/onb-intro-digilocker.jpg'),
  },
  {
    id: 'academy',
    badge: 'LEARN & SAVE',
    title: 'Turn Road Rules Into Relief',
    subtitle:
      'Short visual traffic-safety lessons build real riding habits and unlock instant challan waiver eligibility.',
    image: assetUrl('images/onb-intro-academy.jpg'),
  },
  {
    id: 'rewards',
    badge: 'HABITS PAY',
    title: 'Earn Rewards For Riding Safe',
    subtitle:
      'Build daily safe-riding streaks to unlock points and redeem BIS helmets, riding gear, parking passes, and vouchers.',
    image: assetUrl('images/onb-intro-rewards.jpg'),
  },
];

export const ONBOARDING_SETUP = [
  {
    id: 'helmet',
    title: 'BIS Helmet Check',
    description: 'Confirm ISI-marked full or open-face helmet with buckled chinstrap for rider & pillion.',
    action: 'Confirm Helmet',
    image: assetUrl('images/onb-setup-helmet.jpg'),
  },
  {
    id: 'insurance',
    title: 'Insurance Shield',
    description: 'Link Acko Safe-Rider Shield to cover up to 85% co-pay waiver on first-time minor violations.',
    action: 'Link Insurance',
    image: assetUrl('images/onb-setup-insurance.jpg'),
  },
  {
    id: 'digilocker',
    title: 'DigiLocker Sync',
    description: 'Import verified RC, DL, Insurance & PUC records stored securely on your device.',
    action: 'Sync DigiLocker',
    image: assetUrl('images/onb-setup-digilocker.jpg'),
  },
];

export const DOCUMENTS = [
  {
    id: 'rc',
    code: 'RC',
    title: 'Registration Certificate',
    number: 'MH 12 XX 1234',
    issuer: 'RTO Pune (MH-12)',
    validTill: '18 Aug 2039',
    status: 'Verified',
    vehicle: 'Honda Activa 6G (BS-VI)',
  },
  {
    id: 'dl',
    code: 'DL',
    title: 'Driving License',
    number: 'MH12 20230041982',
    issuer: 'Parivahan Sewa',
    validTill: '14 Mar 2043',
    status: 'Verified',
    vehicle: 'MCWG • Two-Wheeler',
  },
  {
    id: 'ins',
    code: 'INS',
    title: 'Two-Wheeler Insurance',
    number: 'ACKO-2W-4481-PUNE',
    issuer: 'Acko General Insurance',
    validTill: '09 Nov 2027',
    status: 'Active',
    vehicle: 'Zero-Dep + Safe-Rider Waiver',
  },
  {
    id: 'puc',
    code: 'PUC',
    title: 'Emission Certificate (PUC)',
    number: 'MH12-PUC-772109',
    issuer: 'Kothrud Authorised Center',
    validTill: '24 Jan 2027',
    status: 'Expiring Soon',
    vehicle: 'BS-VI Compliant',
  },
];

export const STORE_CATEGORIES = ['All', 'Safety', 'Accessories', 'Parking', 'Vouchers'];

export const STORE_PRODUCTS = [
  {
    id: 'helmet',
    name: 'AeroShield BIS Full-Face Helmet',
    brand: 'Vega • ISI Certified',
    category: 'Safety',
    points: 450,
    mrp: 1899,
    rating: 4.8,
    reviews: 312,
    tag: 'Best Seller',
    image: assetUrl('images/store-helmet.jpg'),
    description:
      'Lightweight polycarbonate shell with quick-release micrometric chinstrap, anti-scratch visor, and dual top air vents built for Pune city commutes.',
    highlights: [
      'ISI / BIS IS 4151:2015 certified',
      'Washable breathable inner liner',
      'Quick-release buckle for 1-hand locking',
    ],
  },
  {
    id: 'gloves',
    name: 'UrbanMesh Riding Gloves',
    brand: 'Rynox Street',
    category: 'Safety',
    points: 220,
    mrp: 999,
    rating: 4.6,
    reviews: 184,
    tag: 'Popular',
    image: assetUrl('images/store-gloves.jpg'),
    description:
      'Breathable knuckle-protected gloves with touchscreen index fingertips and anti-slip palm grip for rainy monsoons and highway rides.',
    highlights: [
      'Touchscreen-compatible fingertips',
      'TPR knuckle armor & palm slider',
      'Reflective wrist strap for night rides',
    ],
  },
  {
    id: 'visor',
    name: 'CrystalClear Anti-Fog Visor',
    brand: 'Studds OEM',
    category: 'Safety',
    points: 180,
    mrp: 649,
    rating: 4.7,
    reviews: 129,
    tag: 'Night Safe',
    image: assetUrl('images/store-visor.jpg'),
    description:
      'Optical-grade clear replacement visor with UV400 filter and anti-fog inner coating—keeps night and monsoon vision crystal sharp.',
    highlights: [
      '100% optically clear night rating',
      'Anti-fog + anti-scratch coating',
      'Tool-free 30-second swap',
    ],
  },
  {
    id: 'mount',
    name: 'ShockLock Phone Mount',
    brand: 'GripMax Moto',
    category: 'Accessories',
    points: 160,
    mrp: 799,
    rating: 4.5,
    reviews: 241,
    tag: 'Essential',
    image: assetUrl('images/store-mount.jpg'),
    description:
      'Vibration-damped handlebar mount that locks your phone securely over speed breakers so you never glance down while navigating.',
    highlights: [
      'Built-in camera OIS damper',
      'Fits 4.7"–6.9" smartphones',
      '360° portrait/landscape rotation',
    ],
  },
  {
    id: 'rain-jacket',
    name: 'PocketDry Moto Rain Jacket',
    brand: 'Decathlon Quechua',
    category: 'Accessories',
    points: 280,
    mrp: 1299,
    rating: 4.8,
    reviews: 95,
    tag: 'Monsoon Pick',
    image: assetUrl('images/store-rain-jacket.jpg'),
    description:
      'Waterproof seam-sealed riding shell that folds into its own palm-sized pouch—fits easily under an Activa 6G seat.',
    highlights: [
      'Folds flat inside under-seat boot',
      'High-visibility reflective back strip',
      'Elastic storm cuffs & high collar',
    ],
  },
  {
    id: 'usb-charger',
    name: 'VoltRide Waterproof USB-C Charger',
    brand: 'Portronics Moto',
    category: 'Accessories',
    points: 190,
    mrp: 699,
    rating: 4.4,
    reviews: 163,
    tag: 'New',
    image: assetUrl('images/store-usb-charger.jpg'),
    description:
      'IP66 dust- and splash-proof fast charger with smart voltage cut-off to protect your scooter battery during long rides.',
    highlights: [
      '18W USB-C PD + USB-A dual ports',
      'IP66 weather-sealed flip cap',
      'Inline fuse & battery protection',
    ],
  },
  {
    id: 'parking',
    name: 'Pune Smart Parking Pass (10 Days)',
    brand: 'PMC Civic Pass',
    category: 'Parking',
    points: 120,
    mrp: 300,
    rating: 4.6,
    reviews: 418,
    tag: 'Civic Perk',
    image: assetUrl('images/store-parking.jpg'),
    description:
      'Contactless QR parking credits valid across FC Road, JM Road, Kothrud, and Pune Metro feeder zones.',
    highlights: [
      'Instant QR activation in app',
      'Valid across 28 smart parking lots',
      'Auto-receipt saved to Documents',
    ],
  },
  {
    id: 'voucher',
    name: '₹250 Fuel & EV Charging Voucher',
    brand: 'HPCL • Ather Grid',
    category: 'Vouchers',
    points: 250,
    mrp: 250,
    rating: 4.9,
    reviews: 604,
    tag: 'Instant',
    image: assetUrl('images/store-voucher.jpg'),
    description:
      'Redeem your safe-riding points for instant fuel or public EV charging credits accepted at participating Pune stations.',
    highlights: [
      'Instant digital code delivery',
      'No minimum bill required',
      'Valid for 90 days from redeem',
    ],
  },
];

export const WEEKLY_STATS = [
  { day: 'Mon', score: 92, trips: 3, distance: 14.2, safe: true },
  { day: 'Tue', score: 96, trips: 2, distance: 9.8, safe: true },
  { day: 'Wed', score: 88, trips: 4, distance: 18.6, safe: true },
  { day: 'Thu', score: 98, trips: 2, distance: 11.4, safe: true },
  { day: 'Fri', score: 94, trips: 3, distance: 15.0, safe: true },
  { day: 'Sat', score: 97, trips: 3, distance: 21.5, safe: true },
  { day: 'Sun', score: 99, trips: 2, distance: 12.1, safe: true },
];

export const QUIZ_MODULES = [
  {
    id: 'helmet-safety',
    title: 'Helmet Safety & BIS Compliance',
    category: 'Core Safety',
    duration: '3 min • 3 questions',
    points: 50,
    completedByDefault: false,
    image: assetUrl('images/quiz-hero-helmet.jpg'),
    summary:
      'Learn why chinstrap locking, pillion helmets, and clear visors dramatically reduce city injury risk and prevent common challans.',
    questions: [
      {
        id: 'q1',
        image: assetUrl('images/quiz-q1-chinstrap.jpg'),
        prompt: 'When is a BIS/ISI-marked helmet legally considered worn correctly?',
        options: [
          'Resting on your head even with the strap open',
          'Strapped snugly under the chin with the buckle locked',
          'Hung on the mirror or elbow while riding slow',
          'Only required on highways above 60 km/h',
        ],
        correctIndex: 1,
        explanation:
          'Under the Motor Vehicles Act, an unbuckled helmet is treated as not worn properly—it can fly off in a low-speed impact and attracts a fine.',
      },
      {
        id: 'q2',
        image: assetUrl('images/quiz-q2-pillion.jpg'),
        prompt: 'Who must wear a protective helmet on a two-wheeler in Pune?',
        options: [
          'Only the rider',
          'Both rider and pillion passenger (above age 4)',
          'Only on weekends and night rides',
          'Only riders without a permanent license',
        ],
        correctIndex: 1,
        explanation:
          'Both the rider and pillion passenger above 4 years must wear BIS-certified helmets to stay protected and compliant.',
      },
      {
        id: 'q3',
        image: assetUrl('images/quiz-q3-visor.jpg'),
        prompt: 'Which visor choice is safest for night and monsoon riding?',
        options: [
          'Dark tinted visor to block oncoming headlights',
          'Cracked visor tilted halfway up',
          'Optical-grade clear anti-fog visor',
          'No visor while wearing sunglasses at night',
        ],
        correctIndex: 2,
        explanation:
          'A clear anti-fog visor maximizes road visibility in low light and rain while keeping dust and water out of your eyes.',
      },
    ],
  },
  {
    id: 'flashing-amber',
    title: 'Flashing Amber Signals',
    category: 'Intersections',
    duration: '2 min • 2 questions',
    points: 35,
    completedByDefault: true,
    image: assetUrl('images/quiz-mod-amber.jpg'),
    summary: 'How to read blinking yellow signals safely during late-night or low-traffic hours.',
    questions: [
      {
        id: 'a1',
        image: assetUrl('images/quiz-mod-amber.jpg'),
        prompt: 'What should you do when approaching a flashing amber traffic light?',
        options: [
          'Speed up to clear the junction quickly',
          'Slow down, scan both ways, and proceed with caution',
          'Stop permanently until the light turns green',
          'Sound the horn continuously without braking',
        ],
        correctIndex: 1,
        explanation:
          'Flashing amber means proceed with caution—slow down, yield to pedestrians or crossing vehicles, and cross safely.',
      },
      {
        id: 'a2',
        image: assetUrl('images/quiz-mod-amber.jpg'),
        prompt: 'Who gets priority when a crossing pedestrian steps onto a zebra crossing at a flashing amber light?',
        options: [
          'The vehicle in the fast lane',
          'Whichever vehicle honks first',
          'The pedestrian on the zebra crossing',
          'Only four-wheelers',
        ],
        correctIndex: 2,
        explanation:
          'Pedestrians already stepping onto a zebra crossing always have the right of way.',
      },
    ],
  },
  {
    id: 'school-zone',
    title: 'School Zone Speed & Care',
    category: 'Urban Zones',
    duration: '2 min • 1 question',
    points: 25,
    completedByDefault: false,
    image: assetUrl('images/quiz-mod-school.jpg'),
    summary: 'Safe speed limits, no-honking etiquette, and unpredictable crossing hazards near schools.',
    questions: [
      {
        id: 's1',
        image: assetUrl('images/quiz-mod-school.jpg'),
        prompt: 'What is the safest approach when passing a school zone during dispersal hours?',
        options: [
          'Maintain 50 km/h and weave around buses',
          'Reduce speed to ≤25 km/h, stay alert, and avoid honking',
          'Overtake stopped school buses from the left',
          'Use high beam to warn children',
        ],
        correctIndex: 1,
        explanation:
          'Keep speed under 25 km/h near schools, cover your brakes, and never overtake stopped school buses blindly.',
      },
    ],
  },
  {
    id: 'roundabout',
    title: 'Roundabout Right-of-Way',
    category: 'Traffic Flow',
    duration: '2 min • 1 question',
    points: 25,
    completedByDefault: false,
    image: assetUrl('images/quiz-mod-roundabout.jpg'),
    summary: 'Master lane discipline and yielding rules at busy city circles and junctions.',
    questions: [
      {
        id: 'r1',
        image: assetUrl('images/quiz-mod-roundabout.jpg'),
        prompt: 'In India, who has priority when entering a roundabout?',
        options: [
          'Traffic already circulating inside from your right',
          'Vehicles entering fast from the left',
          'Larger vehicles regardless of direction',
          'Anyone turning right without signaling',
        ],
        correctIndex: 0,
        explanation:
          'Always yield to vehicles already moving inside the roundabout approaching from your right.',
      },
    ],
  },
  {
    id: 'braking-docs',
    title: 'Wet Braking & Document Checks',
    category: 'Monsoon Prep',
    duration: '2 min • 1 question',
    points: 25,
    completedByDefault: false,
    image: assetUrl('images/quiz-mod-braking.jpg'),
    summary: 'Smooth CBS/ABS braking technique on wet roads and what digital docs traffic police accept.',
    questions: [
      {
        id: 'b1',
        image: assetUrl('images/quiz-mod-braking.jpg'),
        prompt: 'Are Driving License and RC shown in DigiLocker legally valid during a traffic check?',
        options: [
          'No, only laminated physical cards count',
          'Yes, DigiLocker & mParivahan records are legally equivalent',
          'Only valid inside your home state',
          'Only valid for electric vehicles',
        ],
        correctIndex: 1,
        explanation:
          'Under the Motor Vehicles Rules, electronic documents issued via DigiLocker or mParivahan carry the same legal validity as originals.',
      },
    ],
  },
];
