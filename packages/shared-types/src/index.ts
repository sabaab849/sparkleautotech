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
};

export type Address = {
  id: string;
  label: string;
  detail: string;
  note: string;
};

export type CameraState = "connected" | "reconnecting" | "disconnected";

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
  },
];

export const addresses: Address[] = [
  {
    id: "home",
    label: "Home · Seawoods",
    detail: "B-1204, Palm Beach Residency, Sector 50, Seawoods, Navi Mumbai 400706",
    note: "Parking: Tower B, Bay 42",
  },
  {
    id: "work",
    label: "Work · Vashi",
    detail: "Raghuleela Mall Annexe, Sector 30A, Vashi, Navi Mumbai 400703",
    note: "Meet at visitor parking",
  },
  {
    id: "family",
    label: "Family · Nerul",
    detail: "Sector 21, Nerul East, Navi Mumbai 400706",
    note: "Call at gate",
  },
];
