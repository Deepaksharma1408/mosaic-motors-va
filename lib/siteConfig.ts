// Central configuration and mock data source for Mosaic Motors VA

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
  image: string;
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
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube';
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
  certifications: string[];
  image: string;
  avatar?: string;
  specialty?: string;
  bio: string;
}

export interface MockAppointment {
  id: string;
  code: string;
  customerName: string;
  customerPhone?: string;
  phone: string;
  email: string;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  vehicle: string;
  serviceId: string;
  serviceTitle: string;
  date: string;
  timeSlot: string;
  status: 'Received' | 'Confirmed' | 'In Progress' | 'Inspection Done' | 'Ready for Pickup' | 'Completed';
  currentStage: any;
  notes?: string;
  createdAt: string;
}

export interface SmsLogEntry {
  id: string;
  appointmentId?: string;
  recipientPhone?: string;
  recipientName?: string;
  customerName?: string;
  direction?: 'Outbound' | 'Inbound' | 'outbound' | 'inbound';
  messageType?: string;
  body?: string;
  message?: string;
  sentAt?: string;
  timestamp?: string;
  status: 'Delivered' | 'Pending' | 'Failed' | 'Sent';
}

export const SITE_CONFIG = {
  name: "Mosaic Motors VA",
  legalName: "Mosaic Motors Automotive Care LLC",
  tagline: "Falls Church's Premier Automotive Repair & State Inspection Facility",
  establishedYear: 1999,
  address: {
    formatted: "104 E Broad St, Falls Church, VA 22046",
    street: "104 E Broad St",
    city: "Falls Church",
    state: "VA",
    zip: "22046",
    mapsUrl: "https://maps.google.com/?q=104+E+Broad+St+Falls+Church+VA+22046",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.748231928424!2d-77.1724!3d38.8821!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b4d932e6fb35%3A0x8898125867160352!2s104%20E%20Broad%20St%2C%20Falls%20Church%2C%20VA%2022046!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
  },
  contact: {
    phone: "(703) 555-0199",
    phoneClean: "7035550199",
    emergencyPhone: "(703) 555-0199",
    email: "service@mosaicmotorsva.com",
    address: {
      formatted: "104 E Broad St, Falls Church, VA 22046",
      street: "104 E Broad St",
      city: "Falls Church",
      state: "VA",
      zip: "22046",
      mapsUrl: "https://maps.google.com/?q=104+E+Broad+St+Falls+Church+VA+22046",
    },
    city: "Falls Church",
    state: "VA",
    zip: "22046",
    fullAddress: "104 E Broad St, Falls Church, VA 22046",
    googleMapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.748231928424!2d-77.1724!3d38.8821!2m3!1f0!1f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b7b4d932e6fb35%3A0x8898125867160352!2s104%20E%20Broad%20St%2C%20Falls%20Church%2C%20VA%2022046!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
  },
  hours: Object.assign(
    [
      { day: "Monday - Friday", days: "Monday - Friday", hours: "7:30 AM - 6:00 PM", time: "7:30 AM - 6:00 PM" },
      { day: "Saturday", days: "Saturday", hours: "8:00 AM - 3:00 PM", time: "8:00 AM - 3:00 PM" },
      { day: "Sunday", days: "Sunday", hours: "Closed", time: "Closed" }
    ],
    {
      weekday: "7:30 AM - 6:00 PM",
      saturday: "8:00 AM - 3:00 PM",
      sunday: "Closed",
      summary: "Mon-Fri: 7:30am–6pm | Sat: 8am–3pm",
      schedule: [
        { day: "Monday - Friday", days: "Monday - Friday", hours: "7:30 AM - 6:00 PM", time: "7:30 AM - 6:00 PM" },
        { day: "Saturday", days: "Saturday", hours: "8:00 AM - 3:00 PM", time: "8:00 AM - 3:00 PM" },
        { day: "Sunday", days: "Sunday", hours: "Closed", time: "Closed" }
      ]
    }
  ),
  stats: [
    { label: "Years Serving NoVA", value: "25+" },
    { label: "Vehicles Serviced", value: "18,500+" },
    { label: "Google Rating", value: "4.9 ★" },
    { label: "ASE Master Techs", value: "100%" }
  ],
  socials: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    googleMyBusiness: "https://google.com"
  },
  certifications: ["ASE Master Certified", "VA Official State Inspection Station", "Bosch Authorized Service"]
};

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: "oil-service",
    slug: "synthetic-oil-service",
    title: "Synthetic Oil & Filter Service",
    category: "Routine Maintenance",
    shortDesc: "Premium full-synthetic oil exchange with OEM filter, fluid top-offs, and 30-point safety check.",
    fullDesc: "Protect your engine from premature wear and thermal breakdown with our factory-spec full synthetic oil service. We drain old oil, install an OEM-grade oil filter, replenish essential fluids (washer, coolant, brake fluid), and conduct a comprehensive 30-point digital vehicle inspection with photo updates sent to your phone.",
    features: [
      "Up to 5 qts Premium Full-Synthetic Oil",
      "OEM Quality Filter Replacement",
      "Comprehensive 30-Point Digital Safety Check",
      "Tire Pressure & Fluid Level Top-Off",
      "Digital Inspection Report Sent to Your Phone"
    ],
    estimatedTime: "45 Mins",
    startingPrice: "$79.99",
    iconName: "Droplets",
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    isPopular: true,
  },
  {
    id: "brake-service",
    slug: "brake-system-repair",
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
    image: "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1504222490345-c075b6008014?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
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
    image: "https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80",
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
    platform: "youtube",
    username: "Mosaic Motors VA",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80",
    caption: "Watch master technician Dave perform a complete 3D laser alignment and brake rotor resurfacing in our Falls Church facility! 🎥🔧 #MosaicMotors #AutoRepair #FallsChurch",
    likes: 310,
    comments: 29,
    date: "1w ago"
  }
];

export const MOCK_TEAM: TeamMember[] = [
  {
    id: "t1",
    name: "Dave Vance",
    role: "Founder & Master ASE Certified Specialist",
    experience: "25+ Years Experience",
    certifications: ["ASE Master Technician", "VA State Safety Inspector", "BMW & Porsche Certified"],
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    specialty: "Master Diagnostics & Shop Owner",
    bio: "Dave founded Mosaic Motors in 1999 with a single goal: offering dealer-level precision with honest, transparent local service."
  },
  {
    id: "t2",
    name: "Alex Ramirez",
    role: "Lead Diagnostic & Electrical Technician",
    experience: "14 Years Experience",
    certifications: ["ASE L1 Advanced Diagnostics", "Hybrid & EV Specialist"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    specialty: "ECU Diagnostics & EV Drive Systems",
    bio: "Specializes in complex ECU troubleshooting, wiring harnesses, and EV drive systems."
  },
  {
    id: "t3",
    name: "Sarah Jenkins",
    role: "Service Advisor & Customer Experience Lead",
    experience: "8 Years Experience",
    certifications: ["Automotive Management Certified", "Customer Care Lead"],
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    specialty: "Service Management & Client Care",
    bio: "Ensures every client receives clear photo estimates, SMS progress updates, and a stress-free service visit."
  }
];

export const MOCK_APPOINTMENTS: MockAppointment[] = [
  {
    id: "app-101",
    code: "MM-9482",
    customerName: "Marcus Vance",
    customerPhone: "(703) 555-0142",
    phone: "(703) 555-0142",
    email: "marcus@example.com",
    vehicleMake: "Audi",
    vehicleModel: "Q7",
    vehicleYear: "2020",
    vehicle: "2020 Audi Q7",
    serviceId: "engine-diagnostics",
    serviceTitle: "Computerized Engine Diagnostics",
    date: "2026-09-02",
    timeSlot: "09:00 AM",
    status: "Confirmed",
    currentStage: 1,
    notes: "Check engine light came on yesterday. Misfire sound on idle.",
    createdAt: "2026-08-31T08:30:00Z"
  },
  {
    id: "app-102",
    code: "MM-3819",
    customerName: "Sarah Jenkins",
    customerPhone: "(703) 555-0188",
    phone: "(703) 555-0188",
    email: "sarahj@example.com",
    vehicleMake: "Honda",
    vehicleModel: "Accord",
    vehicleYear: "2018",
    vehicle: "2018 Honda Accord",
    serviceId: "va-state-inspection",
    serviceTitle: "Virginia Official State Safety Inspection",
    date: "2026-09-01",
    timeSlot: "11:30 AM",
    status: "In Progress",
    currentStage: 2,
    notes: "Also check front windshield wipers.",
    createdAt: "2026-08-31T09:15:00Z"
  },
  {
    id: "app-103",
    code: "MM-7204",
    customerName: "David Miller",
    customerPhone: "(703) 555-0199",
    phone: "(703) 555-0199",
    email: "dmiller@example.com",
    vehicleMake: "Porsche",
    vehicleModel: "911 Carrera",
    vehicleYear: "2022",
    vehicle: "2022 Porsche 911 Carrera",
    serviceId: "brake-service",
    serviceTitle: "Brake System Repair & Replacement",
    date: "2026-09-03",
    timeSlot: "02:00 PM",
    status: "Received",
    currentStage: 0,
    notes: "Ceramic pads replacement request.",
    createdAt: "2026-08-31T10:00:00Z"
  }
];

export const MOCK_SMS_LOGS: SmsLogEntry[] = [
  {
    id: "sms-1",
    appointmentId: "app-101",
    recipientPhone: "(703) 555-0142",
    recipientName: "Marcus Vance",
    customerName: "Marcus Vance",
    direction: "Outbound",
    messageType: "Booking Confirmation",
    body: "Hi Marcus, your appointment at Mosaic Motors VA for Computerized Engine Diagnostics is confirmed for Sept 2 at 09:00 AM. Code: MM-9482.",
    message: "Hi Marcus, your appointment at Mosaic Motors VA for Computerized Engine Diagnostics is confirmed for Sept 2 at 09:00 AM. Code: MM-9482.",
    sentAt: "2026-08-31T08:30:05Z",
    timestamp: "2026-08-31T08:30:05Z",
    status: "Delivered"
  },
  {
    id: "sms-2",
    appointmentId: "app-102",
    recipientPhone: "(703) 555-0188",
    recipientName: "Sarah Jenkins",
    customerName: "Sarah Jenkins",
    direction: "Outbound",
    messageType: "Status Update",
    body: "Hi Sarah, your 2018 Honda Accord is currently in the Diagnostic Bay for VA State Inspection. Estimated ready time: 12:15 PM.",
    message: "Hi Sarah, your 2018 Honda Accord is currently in the Diagnostic Bay for VA State Inspection. Estimated ready time: 12:15 PM.",
    sentAt: "2026-08-31T09:30:12Z",
    timestamp: "2026-08-31T09:30:12Z",
    status: "Delivered"
  }
];

export const NOTIFICATION_STAGES = [
  { stage: 0, name: 'Received', label: 'Appointment Request Received' },
  { stage: 1, name: 'Confirmed', label: 'Confirmed & Scheduled' },
  { stage: 2, name: 'In Progress', label: 'Vehicle In Workshop Bay' },
  { stage: 3, name: 'Inspection Done', label: 'Inspection Completed' },
  { stage: 4, name: 'Ready for Pickup', label: 'Ready for Customer Pickup' }
];

export const MOCK_ANALYTICS = {
  monthlyAppointments: 142,
  monthlyRevenue: "$48,950",
  avgRating: 4.9,
  smsDelivered: 512,
  monthlyVisits: 3840,
  conversionRate: "4.2%",
  avgBookingTime: "2.5 mins",
  weeklyVolume: [
    { day: "Mon", count: 18 },
    { day: "Tue", count: 24 },
    { day: "Wed", count: 22 },
    { day: "Thu", count: 28 },
    { day: "Fri", count: 32 },
    { day: "Sat", count: 18 }
  ],
  topServices: [
    { name: "VA State Inspection", count: 54, percent: 38 },
    { name: "Synthetic Oil Service", count: 42, percent: 30 },
    { name: "Brake System Repair", count: 28, percent: 20 },
    { name: "Engine Diagnostics", count: 18, percent: 12 }
  ]
};
