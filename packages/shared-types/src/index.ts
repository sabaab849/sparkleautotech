export type Vehicle = {
  id: string;
  name: string;
  registration: string;
  fuel: string;
  category: "Hatchback" | "Sedan" | "SUV" | "Luxury";
};

export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  included: string[];
  active?: boolean;
};

export type Address = {
  id: string;
  label: string;
  detail: string;
  note: string;
};

export type CameraState = "connected" | "reconnecting" | "disconnected";

export type InspectionStatus = "good" | "attention" | "urgent";
export type ApprovalStatus = "pending" | "approved" | "rejected";

export type InspectionItem = {
  id: string;
  name: string;
  status: InspectionStatus;
  description: string;
  hasPhoto: boolean;
  recommendation: string;
  cost: number;
  approval: ApprovalStatus;
};

export type BookingStatus =
  | "confirmed"
  | "mechanic-assigned"
  | "mechanic-on-way"
  | "mechanic-arrived"
  | "inspection-in-progress"
  | "estimate-awaiting-approval"
  | "service-in-progress"
  | "service-completed"
  | "cancelled";

export type FullBooking = {
  id: string;
  customerName: string;
  customerPhone: string;
  vehicleName: string;
  vehicleReg: string;
  vehicleCategory: string;
  serviceName: string;
  serviceCategory: string;
  addressLabel: string;
  addressDetail: string;
  date: string;
  slot: string;
  workerName: string;
  workerId: string;
  amount: number;
  status: BookingStatus;
  paymentStatus: "pending" | "paid" | "refunded";
  paymentMethod: string;
  inspectionItems: InspectionItem[];
  createdAt: string;
};

export type WorkerRecord = {
  id: string;
  name: string;
  workerId: string;
  phone: string;
  email: string;
  serviceArea: string;
  availability: "available" | "on-job" | "offline";
  activeJob: string;
  totalJobs: number;
  rating: number;
  earnings: string;
  skills: string[];
  verified: boolean;
  active: boolean;
  joinedDate: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "creta",
    name: "Hyundai Creta",
    registration: "MH 02 FP 4871",
    fuel: "Petrol",
    category: "SUV",
  },
  {
    id: "baleno",
    name: "Maruti Suzuki Baleno",
    registration: "MH 04 KA 2190",
    fuel: "Petrol",
    category: "Hatchback",
  },
  {
    id: "city",
    name: "Honda City",
    registration: "MH 43 BN 6082",
    fuel: "Petrol",
    category: "Sedan",
  },
  {
    id: "xuv",
    name: "Mahindra XUV700",
    registration: "MH 46 CQ 7314",
    fuel: "Diesel",
    category: "SUV",
  },
];

export const vehicleCatalogue: Record<string, string[]> = {
  Hatchbacks: ["Maruti Suzuki Swift", "Hyundai i20", "Tata Altroz", "Maruti Suzuki Baleno"],
  Sedans: ["Honda City", "Hyundai Verna", "Volkswagen Virtus", "Maruti Suzuki Dzire"],
  SUVs: [
    "Hyundai Creta",
    "Kia Seltos",
    "Tata Nexon",
    "Mahindra XUV700",
    "Tata Harrier",
    "Toyota Fortuner",
  ],
  "Luxury cars": ["BMW 3 Series", "Mercedes-Benz C-Class", "Audi A4"],
};

export const services: Service[] = [
  {
    id: "standard-servicing",
    name: "Standard Servicing",
    category: "Servicing",
    description: "Essential service package to keep your car running smoothly.",
    price: 2999,
    duration: "120 mins",
    included: [
      "Engine oil and filter change",
      "Brake inspection",
      "Fluid top-up",
      "Multi-point check",
    ],
    active: true,
  },
  {
    id: "advance-servicing",
    name: "Advance Servicing",
    category: "Servicing",
    description: "Comprehensive bumper-to-bumper service with detailed diagnostics.",
    price: 5999,
    duration: "240 mins",
    included: [
      "Full engine diagnostics",
      "AC and electrical check",
      "Suspension and alignment",
      "Complete fluid replacement",
    ],
    active: true,
  },
  {
    id: "60-point-inspection",
    name: "60-Point Inspection",
    category: "Inspection",
    description: "Thorough vehicle health check covering 60 critical points.",
    price: 999,
    duration: "60 mins",
    included: [
      "Engine health check",
      "Brake system inspection",
      "Electrical diagnostics",
      "Suspension check",
      "Fluid level analysis",
      "Tyre condition report",
    ],
    active: true,
  },
  {
    id: "ac-service",
    name: "AC Service & Regas",
    category: "Repair",
    description: "Complete AC system service including gas recharge and filter cleaning.",
    price: 1999,
    duration: "90 mins",
    included: [
      "AC gas top-up",
      "Condenser cleaning",
      "Cabin filter replacement",
      "Cooling performance test",
    ],
    active: true,
  },
  {
    id: "ceramic-coating",
    name: "Ceramic Coating",
    category: "Detailing",
    description: "Professional-grade ceramic coating for long-lasting paint protection.",
    price: 8999,
    duration: "360 mins",
    included: [
      "Paint decontamination",
      "Clay bar treatment",
      "Single-layer ceramic application",
      "24-hour cure period",
    ],
    active: true,
  },
  {
    id: "battery-replacement",
    name: "Battery Replacement",
    category: "Repair",
    description: "Battery testing and replacement with warranty coverage.",
    price: 3499,
    duration: "45 mins",
    included: [
      "Battery health test",
      "Terminal cleaning",
      "New battery installation",
      "Electrical system check",
    ],
    active: true,
  },
  {
    id: "interior-detailing",
    name: "Interior Deep Clean",
    category: "Detailing",
    description: "Complete interior restoration and deep cleaning service.",
    price: 2499,
    duration: "180 mins",
    included: [
      "Steam cleaning",
      "Leather conditioning",
      "Dashboard polish",
      "Carpet shampooing",
    ],
    active: true,
  },
];

export const addresses: Address[] = [
  {
    id: "home",
    label: "Home · Bandra",
    detail: "A-402, Bandra Reclamation, Turner Road, Bandra West, Mumbai 400050",
    note: "Parking: Tower A, Bay 12",
  },
  {
    id: "work",
    label: "Work · Worli",
    detail: "One World Centre, Tower 2, Senapati Bapat Marg, Lower Parel, Mumbai 400013",
    note: "Meet at visitor parking",
  },
  {
    id: "family",
    label: "Family · Andheri",
    detail: "Lokhandwala Complex, Andheri West, Mumbai 400053",
    note: "Call at gate",
  },
];

export const demoInspectionItems: InspectionItem[] = [
  {
    id: "insp-1",
    name: "Engine oil condition",
    status: "urgent",
    description: "Oil is dark and degraded beyond service interval. Contamination detected.",
    hasPhoto: true,
    recommendation: "Replace engine oil and filter immediately",
    cost: 1200,
    approval: "pending",
  },
  {
    id: "insp-2",
    name: "Front brake pads",
    status: "urgent",
    description: "Brake pads worn to 15% remaining. Below safe operating threshold.",
    hasPhoto: true,
    recommendation: "Replace front brake pad set",
    cost: 2800,
    approval: "pending",
  },
  {
    id: "insp-3",
    name: "Air filter",
    status: "attention",
    description: "Air filter is moderately clogged. Affecting engine performance.",
    hasPhoto: true,
    recommendation: "Replace air filter for optimal performance",
    cost: 650,
    approval: "pending",
  },
  {
    id: "insp-4",
    name: "Coolant level",
    status: "attention",
    description: "Coolant level is below minimum mark. No visible leaks found.",
    hasPhoto: false,
    recommendation: "Top up coolant to recommended level",
    cost: 350,
    approval: "pending",
  },
  {
    id: "insp-5",
    name: "Tyre condition (all four)",
    status: "good",
    description: "All tyres have adequate tread depth. Pressure within spec.",
    hasPhoto: true,
    recommendation: "No action needed. Next check at 10,000 km.",
    cost: 0,
    approval: "pending",
  },
  {
    id: "insp-6",
    name: "Battery health",
    status: "good",
    description: "Battery holding charge at 94%. Terminal connections clean.",
    hasPhoto: false,
    recommendation: "No action needed",
    cost: 0,
    approval: "pending",
  },
  {
    id: "insp-7",
    name: "Wiper blades",
    status: "attention",
    description: "Wiper blades show streaking. Rubber is starting to crack.",
    hasPhoto: true,
    recommendation: "Replace wiper blade set",
    cost: 450,
    approval: "pending",
  },
];

export const demoBookings: FullBooking[] = [
  {
    id: "SAT-240619",
    customerName: "Arjun Khanna",
    customerPhone: "+91 98765 43210",
    vehicleName: "Hyundai Creta",
    vehicleReg: "MH 02 FP 4871",
    vehicleCategory: "SUV",
    serviceName: "Standard Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Bandra",
    addressDetail: "A-402, Bandra Reclamation, Turner Road",
    date: "19 Jun",
    slot: "10:00 AM",
    workerName: "Rahul More",
    workerId: "SPK-1842",
    amount: 3112,
    status: "service-in-progress",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    inspectionItems: [],
    createdAt: "18 Jun, 9:42 PM",
  },
  {
    id: "SAT-240621",
    customerName: "Riya Shah",
    customerPhone: "+91 98203 11842",
    vehicleName: "Honda City",
    vehicleReg: "MH 43 BN 6082",
    vehicleCategory: "Sedan",
    serviceName: "Advance Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Work · Andheri",
    addressDetail: "Lokhandwala Complex, Andheri West",
    date: "19 Jun",
    slot: "11:30 AM",
    workerName: "Sanjay Patil",
    workerId: "SPK-1771",
    amount: 6112,
    status: "mechanic-arrived",
    paymentStatus: "paid",
    paymentMethod: "Visa ••4821",
    inspectionItems: [],
    createdAt: "17 Jun, 2:14 PM",
  },
  {
    id: "SAT-240624",
    customerName: "Karan Patel",
    customerPhone: "+91 97691 40218",
    vehicleName: "Tata Nexon",
    vehicleReg: "MH 46 CQ 7314",
    vehicleCategory: "SUV",
    serviceName: "Standard Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Juhu",
    addressDetail: "Juhu Tara Road, Near Juhu Beach",
    date: "19 Jun",
    slot: "2:00 PM",
    workerName: "Unassigned",
    workerId: "",
    amount: 3112,
    status: "confirmed",
    paymentStatus: "pending",
    paymentMethod: "UPI",
    inspectionItems: [],
    createdAt: "18 Jun, 10:04 AM",
  },
  {
    id: "SAT-240627",
    customerName: "Ananya Desai",
    customerPhone: "+91 99870 31761",
    vehicleName: "Kia Seltos",
    vehicleReg: "MH 01 EL 8820",
    vehicleCategory: "SUV",
    serviceName: "Advance Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Worli",
    addressDetail: "Worli Sea Face, Annie Besant Road",
    date: "19 Jun",
    slot: "9:30 AM",
    workerName: "Imran Khan",
    workerId: "SPK-1684",
    amount: 6112,
    status: "estimate-awaiting-approval",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    inspectionItems: [
      {
        id: "insp-1",
        name: "Engine oil condition",
        status: "urgent",
        description: "Oil is dark and degraded beyond service interval.",
        hasPhoto: true,
        recommendation: "Replace engine oil and filter",
        cost: 1200,
        approval: "pending",
      },
      {
        id: "insp-2",
        name: "Front brake pads",
        status: "urgent",
        description: "Brake pads worn to 15% remaining.",
        hasPhoto: true,
        recommendation: "Replace front brake pad set",
        cost: 2800,
        approval: "approved",
      },
      {
        id: "insp-3",
        name: "Air filter",
        status: "attention",
        description: "Air filter is moderately clogged.",
        hasPhoto: true,
        recommendation: "Replace air filter",
        cost: 650,
        approval: "rejected",
      },
    ],
    createdAt: "17 Jun, 8:20 AM",
  },
  {
    id: "SAT-240630",
    customerName: "Nikhil Jain",
    customerPhone: "+91 90042 71882",
    vehicleName: "Tata Harrier",
    vehicleReg: "MH 04 BT 9211",
    vehicleCategory: "SUV",
    serviceName: "Standard Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Dadar",
    addressDetail: "Shivaji Park, Dadar West, Mumbai",
    date: "19 Jun",
    slot: "11:30 AM",
    workerName: "Pooja Kale",
    workerId: "SPK-1928",
    amount: 3112,
    status: "mechanic-on-way",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    inspectionItems: [],
    createdAt: "18 Jun, 6:40 PM",
  },
  {
    id: "SAT-240512",
    customerName: "Arjun Khanna",
    customerPhone: "+91 98765 43210",
    vehicleName: "Maruti Suzuki Baleno",
    vehicleReg: "MH 04 KA 2190",
    vehicleCategory: "Hatchback",
    serviceName: "Standard Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Bandra",
    addressDetail: "A-402, Bandra Reclamation, Turner Road",
    date: "12 Jun",
    slot: "3:30 PM",
    workerName: "Pooja Kale",
    workerId: "SPK-1928",
    amount: 3112,
    status: "service-completed",
    paymentStatus: "paid",
    paymentMethod: "UPI",
    inspectionItems: [],
    createdAt: "11 Jun, 9:00 AM",
  },
  {
    id: "SAT-240428",
    customerName: "Arjun Khanna",
    customerPhone: "+91 98765 43210",
    vehicleName: "Hyundai Creta",
    vehicleReg: "MH 02 FP 4871",
    vehicleCategory: "SUV",
    serviceName: "Advance Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Bandra",
    addressDetail: "A-402, Bandra Reclamation, Turner Road",
    date: "28 May",
    slot: "9:00 AM",
    workerName: "Imran Khan",
    workerId: "SPK-1684",
    amount: 6112,
    status: "service-completed",
    paymentStatus: "paid",
    paymentMethod: "Visa ••4821",
    inspectionItems: [
      {
        id: "insp-h1",
        name: "Brake fluid",
        status: "attention",
        description: "Brake fluid was below minimum. Topped up.",
        hasPhoto: false,
        recommendation: "Replaced and topped up",
        cost: 800,
        approval: "approved",
      },
      {
        id: "insp-h2",
        name: "AC compressor belt",
        status: "urgent",
        description: "Belt showed cracking and wear.",
        hasPhoto: true,
        recommendation: "Replaced AC belt",
        cost: 1500,
        approval: "approved",
      },
    ],
    createdAt: "27 May, 10:30 AM",
  },
  {
    id: "SAT-240404",
    customerName: "Arjun Khanna",
    customerPhone: "+91 98765 43210",
    vehicleName: "Hyundai Creta",
    vehicleReg: "MH 02 FP 4871",
    vehicleCategory: "SUV",
    serviceName: "Standard Servicing",
    serviceCategory: "Servicing",
    addressLabel: "Home · Bandra",
    addressDetail: "A-402, Bandra Reclamation, Turner Road",
    date: "4 May",
    slot: "2:00 PM",
    workerName: "Not assigned",
    workerId: "",
    amount: 0,
    status: "cancelled",
    paymentStatus: "refunded",
    paymentMethod: "UPI",
    inspectionItems: [],
    createdAt: "3 May, 4:15 PM",
  },
];

export const demoWorkers: WorkerRecord[] = [
  {
    id: "rahul",
    name: "Rahul More",
    workerId: "SPK-1842",
    phone: "+91 98701 22018",
    email: "rahul.more@sparkle.in",
    serviceArea: "Bandra",
    availability: "on-job",
    activeJob: "SAT-240619",
    totalJobs: 862,
    rating: 4.9,
    earnings: "₹48,620",
    skills: ["Standard Servicing", "Advance Servicing", "Inspection"],
    verified: true,
    active: true,
    joinedDate: "12 Mar 2023",
  },
  {
    id: "sanjay",
    name: "Sanjay Patil",
    workerId: "SPK-1771",
    phone: "+91 98190 40210",
    email: "sanjay.patil@sparkle.in",
    serviceArea: "Andheri",
    availability: "on-job",
    activeJob: "SAT-240621",
    totalJobs: 744,
    rating: 4.8,
    earnings: "₹42,180",
    skills: ["Standard Servicing", "Advance Servicing"],
    verified: true,
    active: true,
    joinedDate: "8 Jun 2023",
  },
  {
    id: "pooja",
    name: "Pooja Kale",
    workerId: "SPK-1928",
    phone: "+91 99302 74820",
    email: "pooja.kale@sparkle.in",
    serviceArea: "Juhu",
    availability: "available",
    activeJob: "—",
    totalJobs: 508,
    rating: 4.9,
    earnings: "₹36,940",
    skills: ["Standard Servicing", "Detailing", "Inspection"],
    verified: true,
    active: true,
    joinedDate: "1 Sep 2023",
  },
  {
    id: "imran",
    name: "Imran Khan",
    workerId: "SPK-1684",
    phone: "+91 97690 18422",
    email: "imran.khan@sparkle.in",
    serviceArea: "Worli",
    availability: "on-job",
    activeJob: "SAT-240627",
    totalJobs: 921,
    rating: 4.7,
    earnings: "₹51,280",
    skills: ["Standard Servicing", "Advance Servicing", "AC Service"],
    verified: true,
    active: true,
    joinedDate: "15 Jan 2023",
  },
  {
    id: "priya",
    name: "Priya Sharma",
    workerId: "SPK-2014",
    phone: "+91 98456 33102",
    email: "priya.sharma@sparkle.in",
    serviceArea: "Dadar",
    availability: "available",
    activeJob: "—",
    totalJobs: 312,
    rating: 4.8,
    earnings: "₹22,840",
    skills: ["Standard Servicing", "Interior Detailing"],
    verified: true,
    active: true,
    joinedDate: "20 Dec 2023",
  },
  {
    id: "vikram",
    name: "Vikram Yadav",
    workerId: "SPK-1555",
    phone: "+91 97891 05420",
    email: "vikram.yadav@sparkle.in",
    serviceArea: "Parel",
    availability: "offline",
    activeJob: "—",
    totalJobs: 645,
    rating: 4.6,
    earnings: "₹38,210",
    skills: ["Standard Servicing", "Battery Replacement"],
    verified: true,
    active: false,
    joinedDate: "5 Nov 2022",
  },
];
