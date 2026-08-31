// Central configuration and mock data source for Mosaic Motors VA
// // TODO: connect backend - Replace mock datasets with REST/GraphQL API or database calls (e.g. Prisma / PostgreSQL)

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  estimatedTime: string;
  startingPrice: string;
  iconName: string;
  isPopular?: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  vehicle: string;
  text: string;
  avatarBg: string;
  verified: boolean;
}

export interface SocialPost {
  id: string;
  platform: 'instagram' | 'facebook' | 'tiktok';
  username: string;
  image: string;
  caption: string;
  likes: number;
  comments: number;
  date: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  certifications: string[];
  bio: string;
  avatar: string;
}

export interface MockAppointment {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  vehicle: string; // e.g. "2021 BMW X5"
  serviceId: string;
  serviceTitle: string;
  date: string;
  timeSlot: string;
  status: 'Confirmed' | 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
  currentStage: number; // 1 to 5
  notes?: string;
  createdAt: string;
}

export interface SmsLogEntry {
  id: string;
  appointmentId: string;
  customerName: string;
  direction: 'outbound' | 'inbound';
  message: string;
  timestamp: string;
  status: 'Delivered' | 'Received' | 'Scheduled';
}

export const SITE_CONFIG = {
  name: "Mosaic Motors VA",
  legalName: "Mosaic Motors Automotive Care LLC",
  tagline: "Premier Auto Repair & Performance Maintenance in Falls Church",
  yearsInBusiness: 25,
  establishedYear: 1999,
  address: {
    street: "104 E Broad St",
    city: "Falls Church",
    state: "VA",
    zip: "22046",
    formatted: "104 E Broad St, Falls Church, VA 22046",
    mapsUrl: "https://maps.google.com/?q=104+E+Broad+St,+Falls+Church,+VA+22046",
    lat: 38.8823,
    lng: -77.1711,
  },
  contact: {
    phone: "(703) 555-0199",
    phoneClean: "7035550199",
    email: "service@mosaicmotorsva.com",
    emergencyPhone: "(703) 555-9111",
  },
  hours: [
    { days: "Monday - Friday", time: "7:30 AM - 6:00 PM" },
    { days: "Saturday", time: "8:00 AM - 3:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  socials: {
    instagram: "https://instagram.com/mosaicmotorsva",
    facebook: "https://facebook.com/mosaicmotorsva",
    tiktok: "https://tiktok.com/@mosaicmotorsva",
    googleMyBusiness: "https://g.page/mosaicmotorsva",
  },
  stats: [
    { label: "Years Serving VA", value: "25+" },
    { label: "Vehicles Serviced", value: "18,500+" },
    { label: "Google Rating", value: "4.9 ★" },
    { label: "ASE Master Techs", value: "100%" },
  ],
  certifications: [
    "ASE Master Certified Technicians",
    "Official Virginia State Inspection Station",
    "Bosch Car Service Authorized Network",
    "AAA Approved Auto Repair Shop",
    "BBB Accredited Business (A+ Rating)",
    "Delco & Motorcraft Preferred Service Center"
  ]
};

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "oil-change",
    slug: "oil-change",
    title: "Synthetic Oil & Filter Service",
    category: "Routine Maintenance",
    shortDesc: "Premium full-synthetic oil exchange with OEM filter, fluid top-offs, and 30-point safety check.",
    fullDesc: "Ensure peak motor performance and engine longevity with our precision oil change service. We use high-performance full synthetic oils tailored to your engine specifications, replace the oil filter with premium OEM components, adjust tire pressure, top off all vital fluids, and conduct a thorough 30-point vehicle safety inspection.",
    features: [
      "Up to 5 qts Premium Full-Synthetic Oil",
      "OEM Quality Filter Replacement",
      "Comprehensive 30-Point Digital Safety Check",
      "Fluid Level Adjustments & Tire Inspection",
      "Service Indicator Light Reset"
    ],
    estimatedTime: "45 Mins",
    startingPrice: "$79.99",
    iconName: "Droplets",
    isPopular: true,
  },
  {
    id: "brake-repair",
    slug: "brake-repair",
    title: "Brake System Repair & Replacement",
    category: "Safety & Stopping",
    shortDesc: "Complete ceramic brake pad replacement, rotor resurfacing/replacement, fluid flush, and ABS diagnostics.",
    fullDesc: "Your safety on Northern Virginia roads depends on dependable braking power. Our ASE-certified technicians inspect pads, rotors, calipers, hoses, and master cylinders. We replace worn pads with low-dust ceramic pads, resurface or replace rotors, and perform high-pressure hydraulic brake fluid flushes for crisp, reliable response.",
    features: [
      "Premium Low-Dust Ceramic Pads",
      "Precision Machine Rotor Resurfacing or Replacement",
      "Hydraulic Line & Caliper Inspection",
      "Complete Brake Fluid System Flush",
      "2-Year / 24,000 Mile Parts & Labor Warranty"
    ],
    estimatedTime: "1.5 Hours",
    startingPrice: "$189.00",
    iconName: "Disc",
    isPopular: true,
  },
  {
    id: "engine-diagnostics",
    slug: "engine-diagnostics",
    title: "Computerized Engine Diagnostics",
    category: "Diagnostics & Electronics",
    shortDesc: "Advanced dealer-level OBD-II diagnostic scanning for check engine lights, misfires, and sensor issues.",
    fullDesc: "Don't guess what your Check Engine Light means. We utilize state-of-the-art diagnostic scanners compatible with European, Asian, and Domestic vehicles to pinpoint sensor malfunctions, cylinder misfires, EVAP leaks, and electrical system faults with pinpoint accuracy.",
    features: [
      "Full ECU Computer Code Extraction & Live Data Logging",
      "Ignition Misfire & Fuel Injection Testing",
      "Sensor & Wiring Harness Continuity Check",
      "Comprehensive Digital Inspection Report to Your Phone",
      "Diagnostic Fee Applied Toward Repair Costs"
    ],
    estimatedTime: "1 Hour",
    startingPrice: "$95.00",
    iconName: "Cpu",
    isPopular: true,
  },
  {
    id: "transmission-service",
    slug: "transmission-service",
    title: "Transmission Service & Maintenance",
    category: "Drivetrain",
    shortDesc: "Automatic & manual transmission fluid flush, pan gasket replacement, filter swap, and clutch inspection.",
    fullDesc: "Smooth gear shifting is vital for your vehicle's drivability and power delivery. We provide total transmission fluid exchanges, pan cleaning, filter replacement, solenoid testing, and manual transmission clutch adjustments for seamless acceleration.",
    features: [
      "Synthetic Transmission Fluid Flush",
      "New Transmission Pan Gasket & Magnet Cleaning",
      "Filter Replacement & Debris Screening",
      "Shift Solenoid & Pressure Sensor Inspection",
      "Road Test & Gear Engagement Verification"
    ],
    estimatedTime: "2 Hours",
    startingPrice: "$249.00",
    iconName: "Cog",
  },
  {
    id: "ac-heating-repair",
    slug: "ac-heating-repair",
    title: "Climate Control & AC Repair",
    category: "Comfort",
    shortDesc: "R134a / R1234yf refrigerant recharge, compressor testing, leak detection dye test, and heater core service.",
    fullDesc: "Stay comfortable in any season. We test your vehicle's air conditioning and heating performance, evacuate and recharge R134a or new R1234yf refrigerant systems, inspect compressors and evaporators, and inject UV dye to detect microscopic leaks.",
    features: [
      "Full Evac & Recharge with OEM Refrigerant",
      "Nitrogen Pressure & UV Leak Detection Test",
      "Cabin Air Filter Replacement & Disinfection",
      "Compressor Clutch & Belt Tension Test",
      "Blower Motor & Heater Core Inspection"
    ],
    estimatedTime: "1 Hour",
    startingPrice: "$129.00",
    iconName: "Thermometer",
  },
  {
    id: "tire-alignment",
    slug: "tire-alignment",
    title: "Tire Service, Balancing & Alignment",
    category: "Wheels & Suspension",
    shortDesc: "Laser-guided 4-wheel alignment, computer high-speed balancing, tire rotation, and tread inspection.",
    fullDesc: "Extend tire life and enjoy a smooth, quiet ride across Falls Church and I-66. We perform 4-wheel alignment using 3D laser imaging, high-speed dynamic balancing, tire rotation, and TPMS sensor calibration.",
    features: [
      "3D Laser 4-Wheel Suspension Alignment",
      "High-Speed Dynamic Computer Wheel Balance",
      "Tire Rotation & Tread Depth Analysis",
      "TPMS Sensor Calibration & Pressure Adjustment",
      "Suspension Bushing & Ball Joint Safety Check"
    ],
    estimatedTime: "1 Hour",
    startingPrice: "$119.00",
    iconName: "Compass",
    isPopular: true,
  },
  {
    id: "electrical-battery",
    slug: "electrical-battery",
    title: "Battery, Starter & Electrical System",
    category: "Electrical",
    shortDesc: "High-grade AGM/EFB battery replacement, alternator testing, starter diagnosis, and electrical tracing.",
    fullDesc: "Avoid being stranded with a dead battery. We conduct complete electrical health tests including cranking amp analysis, alternator output load testing, starter draw verification, and parasitic battery drain diagnostics.",
    features: [
      "Heavy-Duty AGM / Interstate Battery Installation",
      "Terminal Cleaning & Corrosion Prevention Coating",
      "Alternator Voltage & Current Output Test",
      "Starter Motor Current Draw Inspection",
      "3-Year Free Replacement Battery Warranty"
    ],
    estimatedTime: "30 Mins",
    startingPrice: "$149.00",
    iconName: "Zap",
  },
  {
    id: "va-state-inspection",
    slug: "va-state-inspection",
    title: "Virginia Official State Safety Inspection",
    category: "Compliance & Safety",
    shortDesc: "Official Commonwealth of Virginia certified safety inspection for cars, trucks, and SUVs.",
    fullDesc: "Mosaic Motors VA is an authorized Commonwealth of Virginia Safety Inspection Station. We thoroughly inspect your vehicle according to official state guidelines: brakes, lights, steering, suspension, tires, glass, seatbelts, and exhaust emissions compliance.",
    features: [
      "Official Virginia Certified Safety Technician Inspection",
      "Complete Checklist: Brakes, Steering, Lights, Wipers & Glass",
      "Official VA Safety Decal Affixed Upon Approval",
      "Complimentary Written Pre-Check Report",
      "Same-Day Repair Options Available If Inspection Fails"
    ],
    estimatedTime: "30 Mins",
    startingPrice: "$20.00",
    iconName: "ShieldCheck",
    isPopular: true,
  }
];

export const MOCK_REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Marcus Vance",
    location: "Falls Church, VA",
    rating: 5,
    date: "3 days ago",
    vehicle: "2020 Audi Q7",
    text: "Mosaic Motors has maintained my vehicles for over 10 years. They diagnosed a tricky electrical issue that the dealership quoted $3,000 for, and fixed it for under $600! Honest, communicative, and true master mechanics.",
    avatarBg: "bg-blue-600",
    verified: true,
  },
  {
    id: "r2",
    author: "Sarah Jenkins",
    location: "Arlington, VA",
    rating: 5,
    date: "1 week ago",
    vehicle: "2018 Honda Accord",
    text: "Super fast VA State Inspection and oil change! I brought my car in during my lunch break and was out in 35 minutes. Clean waiting lounge with great coffee and Wi-Fi. Will definitely be back!",
    avatarBg: "bg-emerald-600",
    verified: true,
  },
  {
    id: "r3",
    author: "David Miller",
    location: "McLean, VA",
    rating: 5,
    date: "2 weeks ago",
    vehicle: "2022 Porsche 911 Carrera",
    text: "Finding a reliable shop in NoVA for high-end European cars is tough. The team at Mosaic Motors handled my brake rotors and 4-wheel alignment with dealer-level precision. Highly recommended!",
    avatarBg: "bg-amber-600",
    verified: true,
  },
  {
    id: "r4",
    author: "Elena Rostova",
    location: "Tysons, VA",
    rating: 5,
    date: "3 weeks ago",
    vehicle: "2019 Subaru Outback",
    text: "My AC stopped blowing cold air right at the start of summer. Mosaic Motors found a minor valve leak, recharged the system, and had me back on the road the same day. Transparent pricing with no upsells.",
    avatarBg: "bg-purple-600",
    verified: true,
  },
  {
    id: "r5",
    author: "Robert Chen",
    location: "Vienna, VA",
    rating: 5,
    date: "1 month ago",
    vehicle: "2017 Ford F-150 SuperCrew",
    text: "25+ years in business for a reason! They treat you like family. Had transmission service done here and the truck shifts smoother than the day I bought it.",
    avatarBg: "bg-indigo-600",
    verified: true,
  },
  {
    id: "r6",
    author: "Amanda Sterling",
    location: "Falls Church, VA",
    rating: 5,
    date: "1 month ago",
    vehicle: "2021 BMW X5",
    text: "The digital inspection report sent directly to my phone with photos of the worn brake pads was super helpful. Loved the SMS notification updates throughout the repair process!",
    avatarBg: "bg-teal-600",
    verified: true,
  }
];

export const MOCK_SOCIAL_POSTS: SocialPost[] = [
  {
    id: "s1",
    platform: "instagram",
    username: "@mosaicmotorsva",
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=600&q=80",
    caption: "Precision alignment day! 🚗 Modern 3D laser system tuning this classic BMW M3 for peak track & street stability. #MosaicMotors #FallsChurch #BMWRepair #AutoTech",
    likes: 184,
    comments: 14,
    date: "2d ago"
  },
  {
    id: "s2",
    platform: "facebook",
    username: "Mosaic Motors VA",
    image: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80",
    caption: "Be prepared for summer road trips! Stop by 104 E Broad St for a full AC diagnostic & 30-point safety check. Call (703) 555-0199 to reserve your slot.",
    likes: 92,
    comments: 8,
    date: "4d ago"
  },
  {
    id: "s3",
    platform: "tiktok",
    username: "@mosaicmotors_va",
    image: "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=600&q=80",
    caption: "Ever wondered what happens during a VA State Safety Inspection? Our master technician Dave walks through the 10 key brake and suspension checks! 🔧✨",
    likes: 1420,
    comments: 67,
    date: "1w ago"
  },
  {
    id: "s4",
    platform: "instagram",
    username: "@mosaicmotorsva",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
    caption: "Another Porsche 911 pre-purchase inspection completed! Helping Northern Virginia drivers buy with 100% confidence for over 25 years. 🛡️",
    likes: 310,
    comments: 29,
    date: "1w ago"
  }
];

export const MOCK_TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Dave Miller",
    role: "Founder & Master Technician",
    experience: "28 Years Experience",
    specialty: "Engine Diagnostics & European Performance",
    certifications: ["ASE L1 Advanced Engine Performance", "Bosch Master Specialist", "VA State Certified Inspector"],
    bio: "Dave founded Mosaic Motors in 1999 with a commitment to fair pricing and dealership-grade precision in Falls Church.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "t2",
    name: "Alex Rivera",
    role: "Senior Automotive Specialist",
    experience: "16 Years Experience",
    specialty: "Brake Systems, Suspension & 3D Alignment",
    certifications: ["ASE Master Technician (A1-A8)", "Hunter Engineering Alignment Certified"],
    bio: "Passionate about drivetrain geometry and road safety, Alex oversees all brake and wheel alignment operations.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "t3",
    name: "Carlos Gomez",
    role: "Lead Electrical & HVAC Technician",
    experience: "14 Years Experience",
    specialty: "Hybrid / EV Systems & Climate Control",
    certifications: ["ASE High-Voltage Safety Certified", "MACSA AC Specialist"],
    bio: "Carlos handles complex CAN-bus wiring, hybrid battery health checks, and climate control overhauls.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
  }
];

export const MOCK_APPOINTMENTS: MockAppointment[] = [
  {
    id: "MM-9041",
    customerName: "Amanda Sterling",
    customerPhone: "(703) 555-8821",
    customerEmail: "amanda.s@example.com",
    vehicle: "2021 BMW X5",
    serviceId: "brake-repair",
    serviceTitle: "Brake System Repair & Replacement",
    date: "2026-09-02",
    timeSlot: "09:00 AM",
    status: "Confirmed",
    currentStage: 3,
    notes: "Squeaking sound coming from front driver wheel when braking at slow speeds.",
    createdAt: "2026-08-30 14:15"
  },
  {
    id: "MM-9042",
    customerName: "Marcus Vance",
    customerPhone: "(703) 555-1204",
    customerEmail: "marcus.v@example.com",
    vehicle: "2020 Audi Q7",
    serviceId: "oil-change",
    serviceTitle: "Synthetic Oil & Filter Service",
    date: "2026-09-02",
    timeSlot: "11:30 AM",
    status: "In Progress",
    currentStage: 2,
    notes: "Regular 10,000 mile maintenance interval.",
    createdAt: "2026-08-31 09:30"
  },
  {
    id: "MM-9043",
    customerName: "Elena Rostova",
    customerPhone: "(703) 555-4490",
    customerEmail: "elena.r@example.com",
    vehicle: "2019 Subaru Outback",
    serviceId: "va-state-inspection",
    serviceTitle: "Virginia Official State Safety Inspection",
    date: "2026-09-03",
    timeSlot: "02:00 PM",
    status: "Pending",
    currentStage: 1,
    notes: "State inspection tag expiring this month.",
    createdAt: "2026-08-31 11:10"
  },
  {
    id: "MM-9044",
    customerName: "Jason K.",
    customerPhone: "(703) 555-9912",
    customerEmail: "jason.k@example.com",
    vehicle: "2022 Lexus RX 350",
    serviceId: "tire-alignment",
    serviceTitle: "Tire Service, Balancing & Alignment",
    date: "2026-09-01",
    timeSlot: "10:00 AM",
    status: "Completed",
    currentStage: 5,
    notes: "Slight pull to the right on highway.",
    createdAt: "2026-08-28 16:20"
  }
];

export const NOTIFICATION_STAGES = [
  { stage: 1, name: "Request Received", label: "Slot on hold", defaultBadge: "Received" },
  { stage: 2, name: "Confirmed", label: "Calendar locked", defaultBadge: "Confirmed" },
  { stage: 3, name: "Reminder Sent (24/48hr)", label: "SMS / Email reminder dispatch", defaultBadge: "Sent" },
  { stage: 4, name: "Thank You Email Sent", label: "Post-service receipt & review link", defaultBadge: "Sent" },
  { stage: 5, name: "1-Week Follow-up Sent", label: "Safety re-check & feedback request", defaultBadge: "Completed" }
];

export const MOCK_SMS_LOGS: SmsLogEntry[] = [
  {
    id: "sms-101",
    appointmentId: "MM-9041",
    customerName: "Amanda Sterling",
    direction: "outbound",
    message: "Mosaic Motors: Hi Amanda! Your appointment for Brake System Repair on Sep 2 at 09:00 AM is received. Reply C to confirm.",
    timestamp: "2026-08-30 14:16",
    status: "Delivered"
  },
  {
    id: "sms-102",
    appointmentId: "MM-9041",
    customerName: "Amanda Sterling",
    direction: "inbound",
    message: "C",
    timestamp: "2026-08-30 14:18",
    status: "Received"
  },
  {
    id: "sms-103",
    appointmentId: "MM-9041",
    customerName: "Amanda Sterling",
    direction: "outbound",
    message: "Mosaic Motors: Confirmed! 48hr Reminder: See you Wed Sep 2 @ 9:00 AM at 104 E Broad St, Falls Church. Call (703) 555-0199 for changes.",
    timestamp: "2026-08-31 09:00",
    status: "Delivered"
  },
  {
    id: "sms-104",
    appointmentId: "MM-9042",
    customerName: "Marcus Vance",
    direction: "outbound",
    message: "Mosaic Motors: Hi Marcus! Your vehicle (2020 Audi Q7) is now in bay 2 for Synthetic Oil Service.",
    timestamp: "2026-08-31 09:35",
    status: "Delivered"
  }
];

export const MOCK_ANALYTICS = {
  monthlyVisits: 4820,
  conversionRate: "14.2%",
  avgBookingTime: "1m 45s",
  topServices: [
    { name: "VA State Inspection", percent: 32 },
    { name: "Synthetic Oil Change", percent: 28 },
    { name: "Brake System Repair", percent: 22 },
    { name: "Engine Diagnostics", percent: 18 }
  ],
  trafficSources: [
    { name: "Organic Search (Google)", percent: 54 },
    { name: "Google Maps / Direct", percent: 28 },
    { name: "Social Media (IG/FB)", percent: 12 },
    { name: "Referral / Other", percent: 6 }
  ]
};
