import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Bell,
  CalendarDays,
  Camera,
  CarFront,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  Gauge,
  Headphones,
  History,
  Home,
  IndianRupee,
  LocateFixed,
  LogOut,
  MapPin,
  MapPinned,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Navigation,
  Phone,
  Play,
  Plus,
  Radio,
  ReceiptText,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  Timer,
  Trash2,
  TrendingUp,
  UserRound,
  UserCheck,
  UsersRound,
  Video,
  WalletCards,
  Wifi,
  WifiOff,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import serviceImage from "./assets/sparkle-professional.png";
import bodycamPov from "./assets/bodycam-pov.png";

type Role = "customer" | "worker" | "admin" | "flow" | "questions";
type CustomerStep =
  | "home"
  | "vehicle"
  | "service"
  | "address"
  | "schedule"
  | "login"
  | "checkout"
  | "confirmed"
  | "tracking"
  | "live"
  | "complete";
type CustomerRoute = CustomerStep | "bookings" | "profile";
type WorkerStep = "dashboard" | "jobs" | "job" | "verify" | "session" | "earnings" | "profile";
type CameraState = "connected" | "reconnecting" | "disconnected";

type Vehicle = {
  id: string;
  name: string;
  registration: string;
  fuel: string;
  category: "Hatchback" | "Sedan" | "SUV" | "Luxury";
};

type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: string;
  included: string[];
};

const vehicles: Vehicle[] = [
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

const vehicleCatalogue = {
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

const services: Service[] = [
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

const addresses = [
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

const customerSteps: { id: CustomerStep; label: string }[] = [
  { id: "home", label: "Discover" },
  { id: "vehicle", label: "Vehicle" },
  { id: "service", label: "Service" },
  { id: "address", label: "Address" },
  { id: "schedule", label: "Schedule" },
  { id: "login", label: "Login" },
  { id: "checkout", label: "Checkout" },
  { id: "confirmed", label: "Confirmed" },
  { id: "tracking", label: "Track" },
  { id: "live", label: "Live" },
  { id: "complete", label: "Complete" },
];

const cx = (...classes: (string | false | undefined)[]) => classes.filter(Boolean).join(" ");

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="logo">
      <span className="logo-mark">
        <Sparkles size={18} strokeWidth={2.4} />
      </span>
      {!compact && (
        <span>
          <strong>Sparkle</strong>
          <small>auto tech</small>
        </span>
      )}
    </div>
  );
}

function AppHeader({ role, setRole }: { role: Role; setRole: (role: Role) => void }) {
  const items: { id: Role; label: string }[] = [
    { id: "customer", label: "Customer app" },
    { id: "worker", label: "Worker app" },
    { id: "admin", label: "Admin dashboard" },
    { id: "flow", label: "End-to-end flow" },
    { id: "questions", label: "Assumptions" },
  ];
  return (
    <header className="app-header">
      <Logo />
      <nav className="role-nav" aria-label="Prototype areas">
        {items.map((item) => (
          <button
            key={item.id}
            className={cx(role === item.id && "active")}
            onClick={() => setRole(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className="prototype-pill">
        <span />
        Interactive MVP
      </div>
      <button className="mobile-menu" aria-label="Open menu">
        <Menu size={20} />
      </button>
    </header>
  );
}

function PhoneFrame({
  children,
  label,
  dark = false,
}: {
  children: React.ReactNode;
  label: string;
  dark?: boolean;
}) {
  return (
    <div className={cx("phone-wrap", dark && "dark")}>
      <div className="phone-label">{label}</div>
      <div className="phone">
        <div className="phone-status">
          <span>9:41</span>
          <span className="status-icons">
            <Wifi size={12} />
            <span className="battery" />
          </span>
        </div>
        <div className="phone-content">{children}</div>
        <div className="home-indicator" />
      </div>
    </div>
  );
}

function MobileHeader({
  title,
  back,
  action,
}: {
  title: string;
  back?: () => void;
  action?: React.ReactNode;
}) {
  return (
    <div className="mobile-header">
      {back ? (
        <button className="icon-button" onClick={back} aria-label="Go back">
          <ArrowLeft size={19} />
        </button>
      ) : (
        <Logo compact />
      )}
      <strong>{title}</strong>
      <div className="header-action">{action || <span />}</div>
    </div>
  );
}

function BottomNav({
  active = "home",
  navigate,
}: {
  active?: string;
  navigate?: (route: CustomerRoute) => void;
}) {
  return (
    <nav className="bottom-nav customer-nav" aria-label="Customer navigation">
      {[
        [Home, "Home", "home"],
        [Sparkles, "Services", "service"],
        [ReceiptText, "Bookings", "bookings"],
        [Navigation, "Track", "tracking"],
        [UserRound, "Profile", "profile"],
      ].map(([Icon, label, id]) => {
        const NavIcon = Icon as typeof Home;
        return (
          <button
            key={String(id)}
            className={cx(active === id && "active")}
            onClick={() => navigate?.(id as CustomerRoute)}
            aria-label={String(label)}
          >
            <NavIcon size={18} />
            <span>{String(label)}</span>
          </button>
        );
      })}
    </nav>
  );
}

function PrimaryButton({
  children,
  onClick,
  disabled = false,
  secondary = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  secondary?: boolean;
}) {
  return (
    <button
      className={cx("primary-button", secondary && "secondary")}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

function HomeScreen({
  next,
  navigate,
}: {
  next: () => void;
  navigate: (route: CustomerRoute) => void;
}) {
  return (
    <div className="mobile-screen with-nav">
      <div className="home-top">
        <button className="location-chip">
          <MapPin size={16} />
          <span>
            <small>Service at</small>
            <strong>Powai, Mumbai</strong>
          </span>
          <ChevronDown size={15} />
        </button>
        <button className="icon-button">
          <Bell size={18} />
          <i />
        </button>
      </div>

      <div className="welcome-copy">
        <p>Good morning, Arjun</p>
        <h1>Your car deserves a fresh start.</h1>
      </div>

      <button className="search-box">
        <Search size={17} />
        Search servicing, inspection, repair…
      </button>

      <button className="vehicle-banner" onClick={next}>
        <div className="vehicle-icon">
          <CarFront size={24} />
        </div>
        <div>
          <small>SELECTED VEHICLE</small>
          <strong>MH 02 · Hyundai Creta</strong>
          <span>Petrol · SUV</span>
        </div>
        <ChevronRight size={18} />
      </button>

      <section className="mobile-section">
        <div className="section-title">
          <h2>What does your car need?</h2>
          <button>See all</button>
        </div>
        <div className="category-grid">
          {[
            [Wrench, "Standard", "From ₹2,999"],
            [Zap, "Advance", "From ₹5,999"],
            [Gauge, "Inspection", "60-point check"],
            [Sparkles, "Detailing", "Coming soon"],
          ].map(([Icon, title, sub]) => {
            const CategoryIcon = Icon as typeof Sparkles;
            return (
              <button key={String(title)} onClick={next}>
                <span>
                  <CategoryIcon size={22} />
                </span>
                <strong>{String(title)}</strong>
                <small>{String(sub)}</small>
              </button>
            );
          })}
        </div>
      </section>

      <button className="camera-promo" onClick={next}>
        <img src={serviceImage} alt="Sparkle professional cleaning a car" />
        <span className="camera-promo-overlay" />
        <div className="live-tag">
          <Radio size={12} />
          SPARKLE VIEW
        </div>
        <div className="promo-copy">
          <h3>See every step. Live.</h3>
          <p>Verified professionals. Transparent service.</p>
          <span>
            How Sparkle View works <ArrowRight size={14} />
          </span>
        </div>
      </button>

      <section className="mobile-section home-rich-section">
        <div className="section-title">
          <h2>Popular near Seawoods</h2>
          <button onClick={() => navigate("service")}>View catalogue</button>
        </div>
        <div className="horizontal-service-list">
          {services.slice(0, 3).map((service) => (
            <button key={service.id} onClick={() => navigate("service")}>
              <span>{service.category}</span>
              <strong>{service.name}</strong>
              <small>
                From ₹{service.price} · {service.duration}
              </small>
            </button>
          ))}
        </div>
        <button className="upcoming-preview" onClick={() => navigate("bookings")}>
          <span className="date-badge">
            <strong>19</strong>
            <small>JUN</small>
          </span>
          <span>
            <small>UPCOMING BOOKING</small>
            <strong>Standard Servicing</strong>
            <p>Hyundai Creta · 10:00 AM</p>
          </span>
          <ChevronRight size={17} />
        </button>
        <div className="testimonial-card">
          <div>
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
          </div>
          <p>
            “The live view made the service feel completely transparent. Rahul was punctual and
            thorough.”
          </p>
          <strong>Riya Shah · Nerul</strong>
        </div>
      </section>

      <BottomNav navigate={navigate} />
    </div>
  );
}

function VehicleScreen({
  next,
  back,
  selected,
  onSelect,
}: {
  next: () => void;
  back: () => void;
  selected: string;
  onSelect: (id: string) => void;
}) {
  const [managing, setManaging] = useState(false);
  const activeVehicle = vehicles.find((vehicle) => vehicle.id === selected) || vehicles[0];
  return (
    <div className="mobile-screen">
      <MobileHeader title="Your vehicle" back={back} />
      <div className="screen-body">
        <div className="progress-label">
          <span>Booking details</span>
          <strong>1 of 4</strong>
        </div>
        <div className="mini-progress">
          <span style={{ width: "25%" }} />
        </div>
        <div className="screen-heading">
          <h1>Which car needs care?</h1>
          <p>Prices and service time are tailored to your vehicle.</p>
        </div>

        <div className="vehicle-list">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              className={cx("select-card", selected === vehicle.id && "active")}
              onClick={() => onSelect(vehicle.id)}
            >
              <div className={cx("car-thumb", selected !== vehicle.id && "muted")}>
                <CarFront size={27} />
              </div>
              <div>
                <strong>{vehicle.name}</strong>
                <span>
                  {vehicle.registration} · {vehicle.fuel}
                </span>
                <small>
                  {vehicle.category}
                  {selected === vehicle.id ? " · Default vehicle" : ""}
                </small>
              </div>
              <span className={selected === vehicle.id ? "radio-selected" : "radio-empty"}>
                {selected === vehicle.id && <Check size={13} />}
              </span>
            </button>
          ))}
        </div>
        <button className="add-card" onClick={() => setManaging(!managing)}>
          <Plus size={18} />
          <span>
            <strong>Add another vehicle</strong>
            <small>Registration number, make and model</small>
          </span>
          <ChevronRight size={18} />
        </button>
        {managing && (
          <div className="inline-manager">
            <div className="inline-manager-head">
              <strong>Add a vehicle</strong>
              <button onClick={() => setManaging(false)}>
                <X size={15} />
              </button>
            </div>
            <div className="form-grid">
              <button>
                <span>Brand & model</span>
                <strong>Tata Nexon</strong>
                <ChevronDown size={14} />
              </button>
              <button>
                <span>Registration</span>
                <strong>MH 43 DR 2025</strong>
              </button>
              <button>
                <span>Category</span>
                <strong>SUV</strong>
                <ChevronDown size={14} />
              </button>
              <button>
                <span>Fuel type</span>
                <strong>Petrol</strong>
                <ChevronDown size={14} />
              </button>
            </div>
            <PrimaryButton onClick={() => setManaging(false)}>Save vehicle</PrimaryButton>
          </div>
        )}
        <div className="catalogue-note">
          <strong>Supported vehicle catalogue</strong>
          {Object.entries(vehicleCatalogue).map(([category, models]) => (
            <p key={category}>
              <b>{category}:</b> {models.join(", ")}
            </p>
          ))}
        </div>
      </div>
      <div className="sticky-action">
        <PrimaryButton onClick={next}>
          Continue with {activeVehicle.name.split(" ").slice(-1)} <ArrowRight size={17} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function ServiceScreen({
  next,
  back,
  selected,
  onSelect,
  addon,
  setAddon,
}: {
  next: () => void;
  back: () => void;
  selected: string;
  onSelect: (id: string) => void;
  addon: boolean;
  setAddon: (value: boolean) => void;
}) {
  const [category, setCategory] = useState("Recommended");
  const [detail, setDetail] = useState<Service | null>(null);
  const activeService = services.find((service) => service.id === selected) || services[0];
  const visibleServices =
    category === "Recommended"
      ? services.slice(0, 4)
      : services.filter((service) => service.category.includes(category));
  if (detail) {
    return (
      <div className="mobile-screen">
        <MobileHeader title="Service details" back={() => setDetail(null)} />
        <div className="service-detail-scroll">
          <div className="service-detail-cover">
            <img src={serviceImage} alt="Sparkle professional completing the selected service" />
            <span>{detail.category}</span>
          </div>
          <div className="service-detail-copy">
            <span className="eyebrow">BODYCAM EVIDENCE INCLUDED</span>
            <h1>{detail.name}</h1>
            <p>{detail.description}</p>
            <div className="detail-facts">
              <span>
                <Timer size={16} /> {detail.duration}
              </span>
              <span>
                <Star size={16} fill="currentColor" /> 4.8 · 840 reviews
              </span>
            </div>
            <h3>Pricing by vehicle</h3>
            <div className="tier-row">
              <span>
                Hatchback <b>₹{detail.price - 150}</b>
              </span>
              <span>
                Sedan <b>₹{detail.price}</b>
              </span>
              <span>
                SUV <b>₹{detail.price + 200}</b>
              </span>
            </div>
            <h3>What’s included</h3>
            <ul className="inclusion-list">
              {detail.included.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={14} /> {item}
                </li>
              ))}
            </ul>
            <div className="benefit-note">
              <ShieldCheck size={18} />
              <span>
                <strong>Transparent by default</strong>
                <small>
                  Watch live when streaming is active and receive timestamped completion evidence.
                </small>
              </span>
            </div>
            <h3>Optional add-ons</h3>
            <button
              className={cx("addon-select", addon && "active")}
              onClick={() => setAddon(!addon)}
            >
              <span>
                <strong>Odour removal</strong>
                <small>Cabin-safe neutralisation · 20 mins</small>
              </span>
              <b>+ ₹299</b>
              <span>{addon && <Check size={13} />}</span>
            </button>
            <h3>Related services</h3>
            <div className="related-row">
              {services
                .filter((item) => item.id !== detail.id)
                .slice(0, 2)
                .map((item) => (
                  <button key={item.id} onClick={() => setDetail(item)}>
                    <strong>{item.name}</strong>
                    <small>From ₹{item.price}</small>
                  </button>
                ))}
            </div>
          </div>
        </div>
        <div className="sticky-summary">
          <div>
            <small>STARTING AT</small>
            <strong>₹{detail.price + (addon ? 299 : 0)}</strong>
          </div>
          <PrimaryButton
            onClick={() => {
              onSelect(detail.id);
              setDetail(null);
            }}
          >
            Choose service
          </PrimaryButton>
        </div>
      </div>
    );
  }
  return (
    <div className="mobile-screen">
      <MobileHeader
        title="Servicing"
        back={back}
        action={<button className="text-button">Creta</button>}
      />
      <div className="filter-row">
        {["Recommended", "Servicing"].map((item) => (
          <button
            key={item}
            className={cx("filter-chip", category === item && "active")}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
        <button className="filter-chip">
          <SlidersHorizontal size={13} />
        </button>
      </div>
      <div className="service-scroll">
        <div className="confidence-note">
          <ShieldCheck size={18} />
          <span>
            <strong>Every service includes Sparkle View</strong>
            Live bodycam access and completion evidence
          </span>
        </div>

        {visibleServices.map((service, index) => (
          <article className={cx("service-card", index === 0 && "featured")} key={service.id}>
            {index === 0 && <div className="popular-label">MOST POPULAR</div>}
            <div className="service-card-top">
              <div>
                <span className="eyebrow">{service.category}</span>
                <h2>{service.name}</h2>
                <div className="rating">
                  <Star size={13} fill="currentColor" /> 4.{8 - index} ({840 - index * 120})
                </div>
              </div>
              <div className="service-price">
                <strong>₹{service.price}</strong>
                <span>{service.duration}</span>
              </div>
            </div>
            <p className="service-description">{service.description}</p>
            <ul className="inclusion-list">
              {service.included.slice(0, 3).map((item) => (
                <li key={item}>
                  <Check size={14} /> {item}
                </li>
              ))}
            </ul>
            <button className="details-link" onClick={() => setDetail(service)}>
              View service details <ChevronRight size={14} />
            </button>
            {index === 0 && (
              <div className="service-image">
                <img src={serviceImage} alt="Professional car care" />
                <span>Pricing shown for sedan</span>
              </div>
            )}
            <button
              className={cx("add-service", selected === service.id && "added")}
              onClick={() => onSelect(service.id)}
            >
              {selected === service.id ? (
                <>
                  <Check size={16} /> Selected
                </>
              ) : (
                "Choose service"
              )}
            </button>
          </article>
        ))}

        <button className={cx("addon-card", addon && "selected")} onClick={() => setAddon(!addon)}>
          <div>
            <Plus size={16} />
          </div>
          <span>
            <strong>Popular add-on</strong>Odour removal · 20 mins
          </span>
          <b>{addon ? "Added" : "+ ₹299"}</b>
        </button>
      </div>
      <div className="sticky-summary">
        <div>
          <small>{addon ? "SERVICE + ADD-ON" : "1 SERVICE"}</small>
          <strong>₹{activeService.price + (addon ? 299 : 0)}</strong>
        </div>
        <PrimaryButton onClick={next}>
          Continue <ArrowRight size={16} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function AddressScreen({
  next,
  back,
  selected,
  onSelect,
}: {
  next: () => void;
  back: () => void;
  selected: string;
  onSelect: (id: string) => void;
}) {
  const [adding, setAdding] = useState(false);
  return (
    <div className="mobile-screen">
      <MobileHeader title="Service address" back={back} />
      <div className="map-placeholder">
        <div className="map-road one" />
        <div className="map-road two" />
        <div className="map-road three" />
        <span className="map-label a">Seawoods</span>
        <span className="map-label b">Palm Beach Road</span>
        <div className="pin-pulse">
          <MapPin size={23} fill="currentColor" />
        </div>
        <button className="locate-button">
          <LocateFixed size={17} />
        </button>
      </div>
      <div className="address-sheet">
        <div className="sheet-handle" />
        <h1>Where should we arrive?</h1>
        <button className="address-search">
          <Search size={16} /> Search address or landmark
        </button>
        {addresses.map((address, index) => (
          <button
            key={address.id}
            className={cx("address-card", selected === address.id && "active")}
            onClick={() => onSelect(address.id)}
          >
            <span className="address-icon">
              {index === 0 ? <Home size={18} /> : <MapPinned size={18} />}
            </span>
            <span>
              <strong>{address.label}</strong>
              <p>{address.detail}</p>
              <small>{address.note}</small>
            </span>
            {selected === address.id ? (
              <CheckCircle2 size={18} />
            ) : (
              <span className="radio-empty" />
            )}
          </button>
        ))}
        <button className="add-address" onClick={() => setAdding(!adding)}>
          <Plus size={16} /> Add new address
        </button>
        {adding && (
          <div className="compact-form">
            <strong>New address</strong>
            <button>Flat / building</button>
            <button>Area: Airoli</button>
            <button>Landmark (optional)</button>
            <PrimaryButton onClick={() => setAdding(false)}>Save address</PrimaryButton>
          </div>
        )}
      </div>
      <div className="sticky-action">
        <PrimaryButton onClick={next}>
          Confirm address <ArrowRight size={17} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function ScheduleScreen({
  next,
  back,
  slot,
  onSlot,
}: {
  next: () => void;
  back: () => void;
  slot: string;
  onSlot: (slot: string) => void;
}) {
  return (
    <div className="mobile-screen">
      <MobileHeader title="Choose a time" back={back} />
      <div className="screen-body schedule-body">
        <div className="screen-heading">
          <h1>When should we come?</h1>
          <p>Servicing time depends on the package selected.</p>
        </div>
        <div className="date-row">
          {[
            ["Today", "18"],
            ["Thu", "19"],
            ["Fri", "20"],
            ["Sat", "21"],
            ["Sun", "22"],
          ].map(([day, date], index) => (
            <button key={date} className={cx(index === 1 && "active")}>
              <small>{day}</small>
              <strong>{date}</strong>
              {index === 1 && <span />}
            </button>
          ))}
        </div>
        <div className="availability-note">
          <UsersRound size={17} />
          <span>
            <strong>4 professionals nearby</strong> for Thursday
          </span>
        </div>
        <h3 className="slot-heading">Morning</h3>
        <div className="slot-grid">
          {["8:00 AM", "9:00 AM", "10:00 AM", "11:30 AM", "12:00 PM", "1:30 PM"].map((time, i) => (
            <button
              key={time}
              disabled={i === 0}
              className={cx(slot === time && "active")}
              onClick={() => onSlot(time)}
            >
              {time}
              {i === 0 && <small>Full</small>}
            </button>
          ))}
        </div>
        <h3 className="slot-heading">Afternoon</h3>
        <div className="slot-grid">
          {["2:00 PM", "3:30 PM", "5:00 PM"].map((time) => (
            <button
              key={time}
              className={cx(slot === time && "active")}
              onClick={() => onSlot(time)}
            >
              {time}
            </button>
          ))}
        </div>
        <div className="assumption-note">
          <CircleHelp size={16} />
          <span>
            <strong>Assumption</strong> Slot is reserved for 5 minutes during checkout.
          </span>
        </div>
      </div>
      <div className="sticky-action">
        <PrimaryButton onClick={next}>
          Continue · Thu, {slot} <ArrowRight size={17} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function LoginScreen({ next, back }: { next: () => void; back: () => void }) {
  const [otp, setOtp] = useState(false);
  return (
    <div className="mobile-screen auth-screen">
      <MobileHeader title="" back={back} />
      <div className="auth-icon">
        <ShieldCheck size={28} />
      </div>
      <div className="screen-heading">
        <span className="eyebrow">SAVE YOUR BOOKING</span>
        <h1>{otp ? "Enter the code" : "One quick step"}</h1>
        <p>
          {otp
            ? "We sent a 4-digit code to +91 98765 43210."
            : "Sign in to confirm your service and receive live updates."}
        </p>
      </div>
      {!otp ? (
        <>
          <label className="input-label">Mobile number</label>
          <div className="phone-input">
            <span>+91</span>
            <input value="98765 43210" readOnly />
          </div>
          <PrimaryButton onClick={() => setOtp(true)}>
            Send OTP <ArrowRight size={17} />
          </PrimaryButton>
          <p className="legal-copy">
            By continuing, you agree to Sparkle’s Terms and Privacy Policy.
          </p>
        </>
      ) : (
        <>
          <div className="otp-row">
            {["4", "8", "2", "6"].map((n, index) => (
              <input key={index} value={n} readOnly />
            ))}
          </div>
          <PrimaryButton onClick={next}>
            Verify & continue <ArrowRight size={17} />
          </PrimaryButton>
          <button className="resend">Resend code in 00:24</button>
        </>
      )}
      <div className="browse-note">
        <CheckCircle2 size={17} />
        <span>You could browse freely. Login is only required now to book.</span>
      </div>
    </div>
  );
}

function CheckoutScreen({
  next,
  back,
  vehicle,
  service,
  address,
  slot,
  addon,
}: {
  next: () => void;
  back: () => void;
  vehicle: Vehicle;
  service: Service;
  address: (typeof addresses)[number];
  slot: string;
  addon: boolean;
}) {
  const [couponState, setCouponState] = useState<"idle" | "invalid" | "applied">("idle");
  const [payment, setPayment] = useState("UPI");
  const [payState, setPayState] = useState<"ready" | "pending" | "failed">("ready");
  const subtotal = service.price + (addon ? 299 : 0);
  const discount = couponState === "applied" ? 150 : 0;
  const total = subtotal + 49 + 64 - discount;
  const pay = () => {
    setPayState("pending");
    window.setTimeout(() => {
      setPayState("ready");
      next();
    }, 500);
  };
  return (
    <div className="mobile-screen">
      <MobileHeader title="Review & pay" back={back} />
      <div className="checkout-scroll">
        <div className="booking-summary-card">
          <div className="summary-visual">
            <Sparkles size={22} />
          </div>
          <div>
            <span className="eyebrow">{service.name.toUpperCase()}</span>
            <h2>{vehicle.name}</h2>
            <p>Thu, 19 Jun · {slot}</p>
          </div>
          <button>
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="info-row">
          <MapPin size={18} />
          <span>
            <strong>{address.label}</strong>
            <p>{address.detail}</p>
          </span>
          <button>Change</button>
        </div>
        <div className="info-row">
          <Video size={18} />
          <span>
            <strong>Sparkle View included</strong>
            <p>Live bodycam + service evidence</p>
          </span>
          <BadgeCheck size={18} />
        </div>

        <h3 className="block-title">Payment method</h3>
        <button
          className={cx("payment-option", payment === "UPI" && "active")}
          onClick={() => setPayment("UPI")}
        >
          <span className="upi-mark">UPI</span>
          <span>
            <strong>UPI</strong>
            <small>Pay via any UPI app</small>
          </span>
          <span className={payment === "UPI" ? "radio-selected" : "radio-empty"}>
            {payment === "UPI" && <Check size={12} />}
          </span>
        </button>
        <button
          className={cx("payment-option", payment === "Card" && "active")}
          onClick={() => setPayment("Card")}
        >
          <CreditCard size={20} />
          <span>
            <strong>Credit / debit card</strong>
            <small>Visa, Mastercard, RuPay</small>
          </span>
          <span className={payment === "Card" ? "radio-selected" : "radio-empty"}>
            {payment === "Card" && <Check size={12} />}
          </span>
        </button>

        <h3 className="block-title">Price details</h3>
        <div className="price-card">
          <div>
            <span>
              {service.name} · {vehicle.category}
            </span>
            <b>₹{service.price}</b>
          </div>
          {addon && (
            <div>
              <span>Odour removal</span>
              <b>₹299</b>
            </div>
          )}
          <div>
            <span>Platform fee</span>
            <b>₹49</b>
          </div>
          <div>
            <span>Taxes</span>
            <b>₹64</b>
          </div>
          {discount > 0 && (
            <div className="discount">
              <span>SPARKLE150</span>
              <b>−₹150</b>
            </div>
          )}
          <hr />
          <div className="total">
            <span>Total payable</span>
            <b>₹{total}</b>
          </div>
        </div>
        <div className={cx("coupon-box", couponState)}>
          <Tag size={17} />
          <span>
            <strong>
              {couponState === "applied"
                ? "SPARKLE150 applied"
                : couponState === "invalid"
                  ? "That code isn’t valid"
                  : "Offers & promo codes"}
            </strong>
            <small>
              {couponState === "applied" ? "You saved ₹150" : "Try SPARKLE150 for this prototype"}
            </small>
          </span>
          <button
            onClick={() =>
              setCouponState(
                couponState === "idle" ? "invalid" : couponState === "invalid" ? "applied" : "idle",
              )
            }
          >
            {couponState === "applied" ? "Remove" : "Apply"}
          </button>
        </div>
        {payState === "failed" && (
          <div className="state-banner error">
            <AlertCircle size={17} />
            <span>
              <strong>Payment failed</strong>
              <small>No amount was charged. Try another method.</small>
            </span>
          </div>
        )}
      </div>
      <div className="pay-bar">
        <div>
          <small>TOTAL</small>
          <strong>₹{total}</strong>
          <button onClick={() => setPayState("failed")}>Simulate failure</button>
        </div>
        <PrimaryButton onClick={pay} disabled={payState === "pending"}>
          <ShieldCheck size={16} /> {payState === "pending" ? "Processing…" : `Pay via ${payment}`}
        </PrimaryButton>
      </div>
    </div>
  );
}

function ConfirmedScreen({
  next,
  vehicle,
  service,
  address,
  slot,
}: {
  next: () => void;
  vehicle: Vehicle;
  service: Service;
  address: (typeof addresses)[number];
  slot: string;
}) {
  return (
    <div className="mobile-screen confirmation-screen">
      <div className="confirmation-hero">
        <div className="success-ring">
          <Check size={31} />
        </div>
        <span className="eyebrow">BOOKING SAT-240619</span>
        <h1>You’re all set.</h1>
        <p>We’ll keep you updated as your professional is assigned.</p>
      </div>
      <div className="confirmation-card">
        <div className="date-badge">
          <strong>19</strong>
          <span>JUN</span>
        </div>
        <div>
          <strong>
            {service.name} · {vehicle.name}
          </strong>
          <p>Thursday · {slot}</p>
          <span>{address.label}</span>
        </div>
      </div>
      <div className="timeline-card">
        <div className="timeline-row done">
          <span>
            <Check size={12} />
          </span>
          <div>
            <strong>Booking confirmed</strong>
            <small>Today, 9:42 AM</small>
          </div>
        </div>
        <div className="timeline-line" />
        <div className="timeline-row current">
          <span>
            <RefreshCw size={12} />
          </span>
          <div>
            <strong>Finding your professional</strong>
            <small>Usually takes under 10 minutes</small>
          </div>
        </div>
        <div className="timeline-line muted" />
        <div className="timeline-row muted">
          <span>
            <CarFront size={12} />
          </span>
          <div>
            <strong>Professional en route</strong>
          </div>
        </div>
      </div>
      <div className="camera-expectation">
        <Camera size={20} />
        <div>
          <strong>What happens with Sparkle View?</strong>
          <p>The live feed starts only after your OTP consent at service arrival.</p>
        </div>
      </div>
      <div className="confirmation-actions">
        <PrimaryButton onClick={next}>
          View booking status <ArrowRight size={17} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function TrackingScreen({ next, back }: { next: () => void; back: () => void }) {
  return (
    <div className="mobile-screen tracking-screen">
      <MobileHeader title="Track service" back={back} action={<Headphones size={18} />} />
      <div className="tracking-map">
        <div className="map-road one" />
        <div className="map-road two" />
        <div className="map-road three" />
        <div className="route-line" />
        <div className="worker-pin">
          <Navigation size={16} fill="currentColor" />
        </div>
        <div className="home-pin">
          <Home size={15} />
        </div>
        <div className="eta-pill">
          <Clock3 size={13} /> 12 min away
        </div>
      </div>
      <div className="tracking-sheet">
        <div className="sheet-handle" />
        <div className="tracking-status">
          <span className="pulse-dot" />
          <div>
            <small>PROFESSIONAL EN ROUTE</small>
            <h1>Arriving by 9:52 AM</h1>
          </div>
        </div>
        <div className="worker-card">
          <div className="avatar">RM</div>
          <div>
            <strong>
              Rahul More <BadgeCheck size={15} />
            </strong>
            <p>
              4.9 <Star size={12} fill="currentColor" /> · 862 services
            </p>
            <span>Identity verified · Bodycam equipped</span>
          </div>
          <button>
            <Phone size={17} />
          </button>
        </div>
        <div className="verification-strip">
          <ShieldCheck size={20} />
          <div>
            <strong>Match before service</strong>
            <p>
              Confirm Rahul’s photo, badge <b>SPK-1842</b> and vehicle.
            </p>
          </div>
        </div>
        <div className="arrival-steps">
          <span className="done">
            <Check size={12} />
          </span>
          <i />
          <span className="done">
            <Check size={12} />
          </span>
          <i />
          <span>3</span>
          <div>Assigned</div>
          <div>En route</div>
          <div>Arrived & verified</div>
        </div>
        <PrimaryButton onClick={next}>
          <Video size={17} /> Preview live service
        </PrimaryButton>
      </div>
    </div>
  );
}

function LiveScreen({ next, back }: { next: () => void; back: () => void }) {
  const [camera, setCamera] = useState<CameraState>("connected");
  return (
    <div className="mobile-screen live-screen">
      <div className="live-video">
        <img
          src={bodycamPov}
          alt="First-person bodycam view of worker servicing a car"
        />
        <div className="video-shade" />
        <div className="live-topbar">
          <button onClick={back}>
            <ArrowLeft size={20} />
          </button>
          <div className={cx("connection-pill", camera)}>
            {camera === "connected" ? (
              <>
                <span /> LIVE · 08:42
              </>
            ) : camera === "reconnecting" ? (
              <>
                <RefreshCw size={12} /> RECONNECTING
              </>
            ) : (
              <>
                <WifiOff size={12} /> OFFLINE
              </>
            )}
          </div>
          <button>
            <MoreHorizontal size={20} />
          </button>
        </div>
        {camera !== "connected" && (
          <div className="connection-overlay">
            {camera === "reconnecting" ? (
              <RefreshCw className="spin" size={27} />
            ) : (
              <WifiOff size={27} />
            )}
            <strong>
              {camera === "reconnecting" ? "Restoring live view…" : "Camera connection lost"}
            </strong>
            <p>
              {camera === "reconnecting"
                ? "Service progress is still being recorded."
                : "We’ll keep trying. Your professional can continue the approved checklist."}
            </p>
            {camera === "disconnected" && (
              <button onClick={() => setCamera("reconnecting")}>Try again</button>
            )}
          </div>
        )}
        <div className="camera-id">
          <Camera size={14} /> Rahul · Camera SPK-C392
        </div>
        <div className="prototype-feed-label">PROTOTYPE POV FEED</div>
      </div>
      <div className="live-panel">
        <div className="sheet-handle" />
        <div className="live-title">
          <div>
            <span>STEP 3 OF 5</span>
            <h1>Interior deep clean</h1>
          </div>
          <strong>42%</strong>
        </div>
        <div className="live-progress">
          <span />
        </div>
        <div className="live-meta">
          <span>
            <Timer size={15} /> ~48 min left
          </span>
          <span>
            <CheckCircle2 size={15} /> 2 tasks done
          </span>
        </div>
        <div className="active-task">
          <span className="task-index">03</span>
          <div>
            <strong>Vacuum seats & floor mats</strong>
            <p>Started at 10:37 AM</p>
          </div>
          <span className="task-live">
            <span /> IN PROGRESS
          </span>
        </div>
        <button className="update-row">
          <MessageSquareText size={17} />
          <span>
            <strong>New update from Rahul</strong>
            <small>“Found a stain on rear seat. Treating now.”</small>
          </span>
          <ChevronRight size={16} />
        </button>
        <div className="camera-controls">
          <button
            onClick={() => setCamera("connected")}
            className={cx(camera === "connected" && "active")}
          >
            <Wifi size={15} /> Connected
          </button>
          <button onClick={() => setCamera("reconnecting")}>
            <RefreshCw size={15} /> Reconnect
          </button>
          <button onClick={() => setCamera("disconnected")}>
            <WifiOff size={15} /> Offline
          </button>
        </div>
        <div className="privacy-line">
          <ShieldCheck size={14} /> Stream is encrypted. Audio is off by default.{" "}
          <button>Privacy</button>
        </div>
        <PrimaryButton onClick={next}>
          Simulate service completion <ArrowRight size={16} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function CompleteScreen({ restart }: { restart: () => void }) {
  const [rating, setRating] = useState(5);
  return (
    <div className="mobile-screen completion-screen">
      <MobileHeader title="Service complete" />
      <div className="completion-scroll">
        <div className="complete-hero">
          <div className="success-ring small">
            <Check size={23} />
          </div>
          <span className="eyebrow">COMPLETED AT 12:04 PM</span>
          <h1>Your Creta is sparkling.</h1>
          <p>All 5 checklist items were completed and verified.</p>
        </div>
        <button className="evidence-card">
          <div className="evidence-image">
            <img src={serviceImage} alt="Completion evidence" />
            <span>
              <Play size={17} fill="currentColor" />
            </span>
          </div>
          <div>
            <strong>View service evidence</strong>
            <p>8 photos · 5 checkpoints · Live session log</p>
            <small>Available for 7 days*</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <div className="completion-stats">
          <div>
            <CheckCircle2 size={19} />
            <strong>5 / 5</strong>
            <span>Tasks done</span>
          </div>
          <div>
            <Clock3 size={19} />
            <strong>1h 34m</strong>
            <span>Service time</span>
          </div>
          <div>
            <Video size={19} />
            <strong>1h 21m</strong>
            <span>Live coverage</span>
          </div>
        </div>
        <div className="rating-card">
          <h2>How was your service?</h2>
          <p>Your feedback helps Rahul and Sparkle improve.</p>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} onClick={() => setRating(n)}>
                <Star size={27} fill={n <= rating ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
          <div className="rating-tags">
            <button>Professional</button>
            <button>Great service</button>
            <button>On time</button>
          </div>
        </div>
        <div className="paid-row">
          <ReceiptText size={18} />
          <span>
            <strong>Paid ₹1,412 via UPI</strong>
            <small>Invoice SAT-240619</small>
          </span>
          <button>View</button>
        </div>
      </div>
      <div className="sticky-action">
        <PrimaryButton onClick={restart}>Submit rating & return home</PrimaryButton>
      </div>
    </div>
  );
}

function BookingsScreen({ navigate }: { navigate: (route: CustomerRoute) => void }) {
  const [tab, setTab] = useState("Upcoming");
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const bookingRecords = [
    {
      id: "SAT-240619",
      tab: "Upcoming",
      service: "Standard Servicing",
      vehicle: "Hyundai Creta · MH 02 FP 4871",
      date: "19 Jun · 10:00 AM",
      worker: "Rahul More",
      amount: "₹3,112",
      status: "Professional en route",
    },
    {
      id: "SAT-240621",
      tab: "In Progress",
      service: "Advance Servicing",
      vehicle: "Honda City · MH 43 BN 6082",
      date: "19 Jun · 11:30 AM",
      worker: "Sanjay Patil",
      amount: "₹6,112",
      status: "Service in progress",
    },
    {
      id: "SAT-240512",
      tab: "Completed",
      service: "Standard Servicing",
      vehicle: "Maruti Suzuki Baleno",
      date: "12 Jun · 3:30 PM",
      worker: "Pooja Kale",
      amount: "₹3,112",
      status: "Completed",
    },
    {
      id: "SAT-240428",
      tab: "Completed",
      service: "Advance Servicing",
      vehicle: "Hyundai Creta",
      date: "28 May · 9:00 AM",
      worker: "Imran Khan",
      amount: "₹6,112",
      status: "Completed",
    },
    {
      id: "SAT-240404",
      tab: "Cancelled",
      service: "Standard Servicing",
      vehicle: "Hyundai Creta",
      date: "4 May · 2:00 PM",
      worker: "Not assigned",
      amount: "₹0",
      status: "Cancelled",
    },
  ];
  const visible = bookingRecords.filter((record) => record.tab === tab);
  const detail = bookingRecords.find((record) => record.id === selectedBooking);
  if (detail) {
    return (
      <div className="mobile-screen">
        <MobileHeader
          title="Booking details"
          back={() => setSelectedBooking(null)}
          action={<button className="text-button">Help</button>}
        />
        <div className="booking-detail-scroll">
          <div className="booking-detail-hero">
            <span
              className={cx(
                "status-pill",
                detail.tab === "Completed"
                  ? "arrived"
                  : detail.tab === "Cancelled"
                    ? "attention"
                    : "en-route",
              )}
            >
              {detail.status}
            </span>
            <small>{detail.id}</small>
            <h1>{detail.service}</h1>
            <p>{detail.vehicle}</p>
          </div>
          <div className="detail-block">
            <CalendarDays size={18} />
            <span>
              <strong>{detail.date}</strong>
              <p>Estimated duration: 60–90 minutes</p>
            </span>
          </div>
          <div className="detail-block">
            <MapPin size={18} />
            <span>
              <strong>Home · Seawoods</strong>
              <p>Palm Beach Residency, Sector 50, Navi Mumbai</p>
            </span>
          </div>
          <div className="worker-card">
            <div className="avatar">RM</div>
            <div>
              <strong>
                {detail.worker} <BadgeCheck size={14} />
              </strong>
              <p>
                4.9 <Star size={11} fill="currentColor" /> · Bodycam equipped
              </p>
              <span>Assigned professional</span>
            </div>
            <button>
              <Phone size={16} />
            </button>
          </div>
          <div className="price-card">
            <div>
              <span>Service and add-ons</span>
              <b>{detail.amount}</b>
            </div>
            <div>
              <span>Payment status</span>
              <b>{detail.tab === "Cancelled" ? "Refunded" : "Paid via UPI"}</b>
            </div>
          </div>
          <div className="detail-actions">
            {(detail.tab === "Upcoming" || detail.tab === "In Progress") && (
              <PrimaryButton
                onClick={() => navigate(detail.tab === "In Progress" ? "live" : "tracking")}
              >
                Track service
              </PrimaryButton>
            )}
            {detail.tab === "Upcoming" && (
              <>
                <button>Reschedule booking</button>
                <button className="danger">Cancel booking</button>
              </>
            )}
            {detail.tab === "Completed" && (
              <button>
                <ReceiptText size={16} /> Download invoice
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mobile-screen with-nav">
      <MobileHeader title="My bookings" action={<button className="text-button">Help</button>} />
      <div className="main-tab-row">
        {["Upcoming", "In Progress", "Completed", "Cancelled"].map((item) => (
          <button key={item} className={cx(tab === item && "active")} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="bookings-screen-body">
        <span className="list-eyebrow">
          {tab.toUpperCase()} · {visible.length}
        </span>
        {visible.map((booking) => (
          <button
            className="booking-list-card"
            key={booking.id}
            onClick={() => setSelectedBooking(booking.id)}
          >
            <div className="booking-card-head">
              <span
                className={cx(
                  "status-pill",
                  tab === "Completed" ? "arrived" : tab === "Cancelled" ? "attention" : "en-route",
                )}
              >
                {booking.status}
              </span>
              <small>{booking.id}</small>
            </div>
            <h2>{booking.service}</h2>
            <p>{booking.vehicle}</p>
            <div className="booking-facts">
              <span>
                <CalendarDays size={15} /> {booking.date}
              </span>
              <strong>{booking.amount}</strong>
            </div>
            <div className="booking-professional">
              <div className="avatar">
                {booking.worker
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <span>
                <strong>{booking.worker}</strong>
                <small>View service and payment details</small>
              </span>
              <ChevronRight size={16} />
            </div>
          </button>
        ))}
        {visible.length === 0 && (
          <div className="empty-state">
            <ReceiptText size={28} />
            <strong>No {tab.toLowerCase()} bookings</strong>
            <p>Your bookings will appear here when their status changes.</p>
          </div>
        )}
      </div>
      <BottomNav active="bookings" navigate={navigate} />
    </div>
  );
}

function ProfileScreen({ navigate }: { navigate: (route: CustomerRoute) => void }) {
  const [panel, setPanel] = useState<string | null>(null);
  const panelContent: Record<string, string[]> = {
    Vehicles: ["Hyundai Creta · Default", "Maruti Suzuki Baleno", "Honda City"],
    Addresses: ["Home · Seawoods", "Work · Vashi", "Family · Nerul"],
    Payments: ["UPI · arjun@okhdfcbank", "HDFC Visa ·•• 4821"],
    Offers: ["SPARKLE150 · ₹150 off", "WEEKDAY20 · 20% off selected services"],
    Notifications: ["Booking updates · On", "Offers and tips · On", "WhatsApp alerts · On"],
    Support: [
      "Chat with support",
      "Frequently asked questions",
      "Terms and conditions",
      "Privacy policy",
    ],
  };
  if (panel) {
    return (
      <div className="mobile-screen">
        <MobileHeader
          title={panel}
          back={() => setPanel(null)}
          action={
            panel === "Vehicles" || panel === "Addresses" ? (
              <button className="text-button">Add new</button>
            ) : undefined
          }
        />
        <div className="settings-list">
          {(panelContent[panel] || []).map((item, index) => (
            <button key={item}>
              <span>
                <strong>{item}</strong>
                <small>{index === 0 ? "Primary" : "Tap to view or update"}</small>
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
          {panel === "Vehicles" && (
            <div className="state-banner">
              <CarFront size={18} />
              <span>
                <strong>Vehicle-specific pricing</strong>
                <small>Your default vehicle is used across service recommendations.</small>
              </span>
            </div>
          )}
          {panel === "Support" && (
            <div className="support-card">
              <Headphones size={21} />
              <span>
                <strong>Need immediate help?</strong>
                <small>Support is available daily, 8 AM–10 PM.</small>
              </span>
              <button>Call</button>
            </div>
          )}
        </div>
      </div>
    );
  }
  return (
    <div className="mobile-screen with-nav profile-screen">
      <MobileHeader title="Profile" action={<button className="text-button">Edit</button>} />
      <div className="profile-identity">
        <div className="avatar">AK</div>
        <div>
          <h1>Arjun Khanna</h1>
          <p>+91 98765 43210</p>
        </div>
        <BadgeCheck size={19} />
      </div>
      <div className="profile-summary">
        <div>
          <strong>8</strong>
          <span>Services</span>
        </div>
        <div>
          <strong>2</strong>
          <span>Vehicles</span>
        </div>
        <div>
          <strong>4.9</strong>
          <span>Avg. rating</span>
        </div>
      </div>
      <section className="profile-section">
        <span>YOUR GARAGE</span>
        <button onClick={() => setPanel("Vehicles")}>
          <CarFront size={19} />
          <div>
            <strong>My vehicles</strong>
            <small>3 vehicles · Creta is primary</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button onClick={() => navigate("bookings")}>
          <History size={19} />
          <div>
            <strong>Booking history</strong>
            <small>8 completed services</small>
          </div>
          <ChevronRight size={17} />
        </button>
      </section>
      <section className="profile-section">
        <span>ACCOUNT</span>
        <button onClick={() => setPanel("Addresses")}>
          <MapPin size={19} />
          <div>
            <strong>Saved addresses</strong>
            <small>Seawoods, Vashi, Nerul</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button onClick={() => setPanel("Payments")}>
          <CreditCard size={19} />
          <div>
            <strong>Payment methods</strong>
            <small>UPI and saved cards</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button onClick={() => setPanel("Offers")}>
          <Tag size={19} />
          <div>
            <strong>Offers & saved services</strong>
            <small>2 coupons available</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button onClick={() => setPanel("Notifications")}>
          <Bell size={19} />
          <div>
            <strong>Notifications</strong>
            <small>Booking, offers and WhatsApp</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button onClick={() => setPanel("Support")}>
          <Headphones size={19} />
          <div>
            <strong>Help, FAQs & policies</strong>
            <small>Available 8 AM–10 PM</small>
          </div>
          <ChevronRight size={17} />
        </button>
        <button className="logout-row">
          <LogOut size={19} />
          <div>
            <strong>Logout</strong>
            <small>Sign out of this prototype</small>
          </div>
          <ChevronRight size={17} />
        </button>
      </section>
      <BottomNav active="profile" navigate={navigate} />
    </div>
  );
}

function WeeklyBookingsChart() {
  const [hover, setHover] = useState<number | null>(null);
  const data = [
    { day: "Mon", value: 86 },
    { day: "Tue", value: 118 },
    { day: "Wed", value: 104 },
    { day: "Thu", value: 147 },
    { day: "Fri", value: 132 },
    { day: "Sat", value: 170 },
    { day: "Sun", value: 127 },
  ];
  const max = Math.max(...data.map((d) => d.value));
  const w = 220;
  const h = 90;
  const px = 8;
  const py = 6;
  const cw = w - px * 2;
  const ch = h - py * 2;
  const points = data.map((d, i) => ({
    x: px + (i / (data.length - 1)) * cw,
    y: py + ch - (d.value / (max * 1.15)) * ch,
  }));
  const lineD = points
    .map((p, i) => {
      if (i === 0) return `M${p.x},${p.y}`;
      const prev = points[i - 1];
      const cpx = (prev.x + p.x) / 2;
      return `C${cpx},${prev.y} ${cpx},${p.y} ${p.x},${p.y}`;
    })
    .join(" ");
  const areaD = `${lineD} L${points[points.length - 1].x},${h} L${points[0].x},${h} Z`;

  return (
    <div className="panel overview-chart refined-chart">
      <div className="chart-header">
        <div>
          <h3>Weekly bookings</h3>
          <strong>742</strong>
        </div>
        <span className="chart-badge up">+14%</span>
      </div>
      <div className="chart-area">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="bookingFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--blue)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--blue)" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((frac) => (
            <line
              key={frac}
              x1={px}
              x2={w - px}
              y1={py + ch * (1 - frac)}
              y2={py + ch * (1 - frac)}
              stroke="#e8ecf0"
              strokeWidth="0.5"
            />
          ))}
          <path d={areaD} fill="url(#bookingFill)" />
          <path d={lineD} fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" />
          {points.map((p, i) => (
            <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <circle cx={p.x} cy={p.y} r={8} fill="transparent" />
              <circle
                cx={p.x}
                cy={p.y}
                r={i === data.length - 1 || hover === i ? 3.5 : 0}
                fill="var(--blue)"
                stroke="#fff"
                strokeWidth="1.5"
                className="chart-dot"
              />
            </g>
          ))}
          {hover !== null && (
            <g>
              <line
                x1={points[hover].x}
                x2={points[hover].x}
                y1={points[hover].y + 5}
                y2={h}
                stroke="var(--blue)"
                strokeWidth="0.5"
                strokeDasharray="2,2"
                opacity="0.4"
              />
            </g>
          )}
        </svg>
        {hover !== null && (
          <div
            className="chart-tooltip"
            style={{ left: `${(points[hover].x / w) * 100}%`, top: `${(points[hover].y / h) * 100 - 14}%` }}
          >
            <b>{data[hover].value}</b>
            <span>{data[hover].day}</span>
          </div>
        )}
      </div>
      <div className="chart-labels">
        {data.map((d, i) => (
          <span key={i} className={cx(hover === i && "active")}>{d.day}</span>
        ))}
      </div>
    </div>
  );
}

function RevenueChart() {
  const [hover, setHover] = useState<number | null>(null);
  const data = [
    { date: "12", value: 0.72 },
    { date: "13", value: 1.04 },
    { date: "14", value: 1.22 },
    { date: "15", value: 0.96 },
    { date: "16", value: 1.52 },
    { date: "17", value: 1.76 },
    { date: "18", value: 1.88 },
  ];
  const max = Math.max(...data.map((d) => d.value));
  const avg = data.reduce((s, d) => s + d.value, 0) / data.length;
  const h = 90;
  const barW = 18;
  const gap = 10;
  const totalW = data.length * barW + (data.length - 1) * gap;
  const px = 14;
  const w = totalW + px * 2;
  const py = 8;
  const ch = h - py * 2;
  const avgY = py + ch - (avg / (max * 1.15)) * ch;

  return (
    <div className="panel overview-chart refined-chart">
      <div className="chart-header">
        <div>
          <h3>Revenue</h3>
          <strong>₹6.82L</strong>
        </div>
        <span className="chart-badge up green">+18%</span>
      </div>
      <div className="chart-area">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#16a34a" />
            </linearGradient>
          </defs>
          <line x1={px} x2={w - px} y1={avgY} y2={avgY} stroke="#22c55e" strokeWidth="0.6" strokeDasharray="3,3" opacity="0.5" />
          <text x={w - px + 2} y={avgY + 2} fill="#22c55e" fontSize="4.5" opacity="0.7">avg</text>
          {data.map((d, i) => {
            const barH = (d.value / (max * 1.15)) * ch;
            const x = px + i * (barW + gap);
            const y = py + ch - barH;
            const isHovered = hover === i;
            return (
              <g key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <rect x={x} y={py} width={barW} height={ch} fill="transparent" />
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx={4}
                  fill={isHovered ? "#16a34a" : "url(#revFill)"}
                  opacity={isHovered ? 1 : 0.85}
                  className="rev-bar"
                />
              </g>
            );
          })}
        </svg>
        {hover !== null && (
          <div
            className="chart-tooltip green"
            style={{
              left: `${((px + hover * (barW + gap) + barW / 2) / w) * 100}%`,
              top: `${((py + ch - (data[hover].value / (max * 1.15)) * ch) / h) * 100 - 14}%`,
            }}
          >
            <b>₹{data[hover].value}L</b>
            <span>Jun {data[hover].date}</span>
          </div>
        )}
      </div>
      <div className="chart-labels">
        {data.map((d, i) => (
          <span key={i} className={cx(hover === i && "active")}>{d.date}</span>
        ))}
      </div>
    </div>
  );
}

function CustomerApp() {
  const [step, setStep] = useState<CustomerRoute>("home");
  const [selectedVehicle, setSelectedVehicle] = useState("creta");
  const [selectedService, setSelectedService] = useState("standard-servicing");
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [addon, setAddon] = useState(false);
  const index = customerSteps.findIndex((s) => s.id === step);
  const journeyIndex = Math.max(index, 0);
  const next = () =>
    setStep(customerSteps[Math.min(journeyIndex + 1, customerSteps.length - 1)].id);
  const back = () => setStep(index < 0 ? "home" : customerSteps[Math.max(index - 1, 0)].id);
  const navigate = (route: CustomerRoute) => setStep(route);

  const screen = {
    home: <HomeScreen next={next} navigate={navigate} />,
    vehicle: (
      <VehicleScreen
        next={next}
        back={back}
        selected={selectedVehicle}
        onSelect={setSelectedVehicle}
      />
    ),
    service: (
      <ServiceScreen
        next={next}
        back={back}
        selected={selectedService}
        onSelect={setSelectedService}
        addon={addon}
        setAddon={setAddon}
      />
    ),
    address: (
      <AddressScreen
        next={next}
        back={back}
        selected={selectedAddress}
        onSelect={setSelectedAddress}
      />
    ),
    schedule: (
      <ScheduleScreen next={next} back={back} slot={selectedSlot} onSlot={setSelectedSlot} />
    ),
    login: <LoginScreen next={next} back={back} />,
    checkout: (
      <CheckoutScreen
        next={next}
        back={back}
        vehicle={vehicles.find((item) => item.id === selectedVehicle) || vehicles[0]}
        service={services.find((item) => item.id === selectedService) || services[0]}
        address={addresses.find((item) => item.id === selectedAddress) || addresses[0]}
        slot={selectedSlot}
        addon={addon}
      />
    ),
    confirmed: (
      <ConfirmedScreen
        next={next}
        vehicle={vehicles.find((item) => item.id === selectedVehicle) || vehicles[0]}
        service={services.find((item) => item.id === selectedService) || services[0]}
        address={addresses.find((item) => item.id === selectedAddress) || addresses[0]}
        slot={selectedSlot}
      />
    ),
    tracking: <TrackingScreen next={next} back={back} />,
    live: <LiveScreen next={next} back={back} />,
    complete: <CompleteScreen restart={() => setStep("home")} />,
    bookings: <BookingsScreen navigate={navigate} />,
    profile: <ProfileScreen navigate={navigate} />,
  }[step];
  const screenLabel =
    index >= 0 ? customerSteps[index].label : step === "bookings" ? "My bookings" : "Profile";

  return (
    <main className="customer-workspace">
      <aside className="journey-sidebar">
        <span className="workspace-eyebrow">CUSTOMER EXPERIENCE</span>
        <h1>From discovery to proof of service.</h1>
        <p>
          Browse without an account. Authentication appears only when a customer is ready to
          confirm.
        </p>
        <div className="journey-list">
          {customerSteps.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setStep(item.id)}
              className={cx(step === item.id && "active", index >= 0 && i < index && "done")}
            >
              <span>{i < index ? <Check size={13} /> : String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong>{item.label}</strong>
                <small>
                  {i === 5 ? "Authentication gate" : i === 9 ? "Core USP" : "Customer flow"}
                </small>
              </div>
              {step === item.id && <ArrowRight size={15} />}
            </button>
          ))}
        </div>
      </aside>
      <section className="phone-stage">
        <div className="stage-heading">
          <div>
            <span>
              {index >= 0 ? `SCREEN ${index + 1} / ${customerSteps.length}` : "PRIMARY NAVIGATION"}
            </span>
            <h2>{screenLabel}</h2>
          </div>
          <div className="stage-controls">
            <button onClick={back} disabled={index === 0}>
              <ArrowLeft size={16} />
            </button>
            <button onClick={next} disabled={index < 0 || index === customerSteps.length - 1}>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
        <PhoneFrame label="Customer · iOS / Android" dark={step === "live"}>
          {screen}
        </PhoneFrame>
        <p className="stage-hint">
          <span /> Use the buttons inside the device or the journey list to navigate.
        </p>
      </section>
      <aside className="context-panel">
        <div className="context-header">
          <span>DESIGN NOTES</span>
          <CircleHelp size={16} />
        </div>
        <div className="context-card">
          <strong>
            {step === "live" ? "Trust at the point of service" : "Progressive commitment"}
          </strong>
          <p>
            {step === "live"
              ? "Camera identity, encryption, task progress, and recovery states are visible without overwhelming the feed."
              : "Vehicle and service context persist through the flow. Login is delayed until booking to protect browse conversion."}
          </p>
        </div>
        <div className="context-card accent">
          <Video size={19} />
          <strong>Sparkle View</strong>
          <p>
            Positioned as a standard service layer—not a paid add-on—from discovery through
            completion evidence.
          </p>
        </div>
        <div className="context-list">
          <span>STATE COVERAGE</span>
          {[
            "Happy path",
            "Payment failure",
            "No worker available",
            "Camera reconnect",
            "Delayed arrival",
          ].map((state, i) => (
            <div key={state}>
              <span className={cx(i === 0 || i === 3 ? "ready" : "spec")} />
              {state}
              <small>{i === 0 || i === 3 ? "Interactive" : "Specified"}</small>
            </div>
          ))}
        </div>
      </aside>
    </main>
  );
}

function WorkerBottomNav({
  active,
  navigate,
}: {
  active: string;
  navigate: (step: WorkerStep) => void;
}) {
  return (
    <div className="bottom-nav worker-nav">
      {[
        [Home, "Today", "dashboard"],
        [ReceiptText, "Jobs", "jobs"],
        [WalletCards, "Earnings", "earnings"],
        [UserRound, "Profile", "profile"],
      ].map(([Icon, label, id]) => {
        const I = Icon as typeof Home;
        return (
          <button
            key={String(id)}
            className={cx(active === id && "active")}
            onClick={() => navigate(id as WorkerStep)}
          >
            <I size={18} />
            <span>{String(label)}</span>
          </button>
        );
      })}
    </div>
  );
}

function WorkerApp() {
  const [step, setStep] = useState<WorkerStep>("dashboard");
  const [online, setOnline] = useState(true);
  const [checks, setChecks] = useState([true, true, false, false]);
  const [tasks, setTasks] = useState([true, true, false, false, false, false, false, false]);
  const [jobTab, setJobTab] = useState("New Requests");
  const labels: Record<WorkerStep, string> = {
    dashboard: "Today",
    jobs: "My jobs",
    job: "Job detail",
    verify: "Arrival & camera",
    session: "Live session",
    earnings: "Earnings",
    profile: "Profile",
  };
  const screen =
    step === "dashboard" ? (
      <div className="mobile-screen with-nav">
        <div className="worker-home-head">
          <div>
            <span>THURSDAY, 19 JUNE</span>
            <h1>Good morning, Rahul</h1>
          </div>
          <div className="avatar">RM</div>
        </div>
        <button
          className={cx("availability-card", online && "online")}
          onClick={() => setOnline(!online)}
        >
          <span className="availability-icon">
            <Zap size={20} />
          </span>
          <span>
            <strong>{online ? "You’re available" : "You’re offline"}</strong>
            <small>{online ? "Receiving nearby jobs" : "Go online to receive jobs"}</small>
          </span>
          <span className="toggle">
            <i />
          </span>
        </button>
        <div className="worker-stats">
          <div>
            <small>TODAY</small>
            <strong>4 completed</strong>
            <span>2 upcoming</span>
          </div>
          <div>
            <small>EARNINGS</small>
            <strong>₹1,250</strong>
            <span>Prototype data</span>
          </div>
        </div>
        <div className="performance-strip">
          <span>
            <TrendingUp size={17} />
            <b>96%</b>
            <small>Completion</small>
          </span>
          <span>
            <Star size={17} />
            <b>4.8</b>
            <small>Rating</small>
          </span>
          <span>
            <Camera size={17} />
            <b>Ready</b>
            <small>Camera</small>
          </span>
        </div>
        <div className="section-title">
          <h2>Next assignment</h2>
          <button>View all</button>
        </div>
        <article className="job-card">
          <div className="job-time">
            <strong>10:00</strong>
            <span>AM</span>
            <i />
          </div>
          <div className="job-main">
            <div className="job-badges">
              <span>IN 38 MIN</span>
              <span className="camera-badge">
                <Camera size={11} /> BODYCAM
              </span>
            </div>
            <h2>Standard Servicing · SUV</h2>
            <p>Hyundai Creta · MH 02 FP 4871</p>
            <div className="job-location">
              <MapPin size={15} />
              <span>
                <strong>Hiranandani Gardens, Powai</strong>
                <small>3.2 km · ~12 min</small>
              </span>
            </div>
            <div className="job-pay">
              <span>Est. 90 min</span>
              <strong>Earn ₹620</strong>
            </div>
            <PrimaryButton onClick={() => setStep("job")}>
              View assignment <ArrowRight size={16} />
            </PrimaryButton>
          </div>
        </article>
        <div className="training-card">
          <ShieldCheck size={20} />
          <div>
            <strong>Camera compliance: 98%</strong>
            <p>All checks passed this week.</p>
          </div>
          <ChevronRight size={16} />
        </div>
        <WorkerBottomNav active="dashboard" navigate={setStep} />
      </div>
    ) : step === "jobs" ? (
      <div className="mobile-screen with-nav">
        <MobileHeader title="My jobs" />
        <div className="worker-job-tabs">
          {["New Requests", "Upcoming", "In Progress", "Completed", "Cancelled"].map((item) => (
            <button
              key={item}
              className={cx(jobTab === item && "active")}
              onClick={() => setJobTab(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="worker-jobs-scroll">
          {[
            [
              "SAT-240619",
              "Aarav Mehta",
              "Standard Servicing",
              "Hyundai Creta",
              "MH 02 FP 4871",
              "Seawoods",
              "10:00 AM",
              "₹620",
            ],
            [
              "SAT-240621",
              "Riya Shah",
              "Advance Servicing",
              "Honda City",
              "MH 43 BN 6082",
              "Nerul",
              "11:30 AM",
              "₹740",
            ],
            [
              "SAT-240624",
              "Karan Patel",
              "Standard Servicing",
              "Tata Nexon",
              "MH 46 CQ 7314",
              "Vashi",
              "2:00 PM",
              "₹810",
            ],
            [
              "SAT-240627",
              "Ananya Desai",
              "Advance Servicing",
              "Kia Seltos",
              "MH 01 EL 8820",
              "Belapur",
              "4:30 PM",
              "₹1,050",
            ],
          ]
            .slice(0, jobTab === "New Requests" ? 2 : jobTab === "Cancelled" ? 1 : 3)
            .map((job) => (
              <button className="worker-job-list-card" key={job[0]} onClick={() => setStep("job")}>
                <div>
                  <span>{jobTab.toUpperCase()}</span>
                  <small>{job[0]}</small>
                </div>
                <h2>{job[2]}</h2>
                <p>
                  {job[1]} · {job[3]}
                </p>
                <small>{job[4]}</small>
                <div className="job-list-meta">
                  <span>
                    <MapPin size={13} /> {job[5]}
                  </span>
                  <span>
                    <Clock3 size={13} /> Today, {job[6]}
                  </span>
                  <b>Earn {job[7]}</b>
                </div>
              </button>
            ))}
          {jobTab === "Cancelled" && (
            <div className="state-banner">
              <CircleHelp size={17} />
              <span>
                <strong>Cancelled by customer</strong>
                <small>No action or travel required.</small>
              </span>
            </div>
          )}
        </div>
        <WorkerBottomNav active="jobs" navigate={setStep} />
      </div>
    ) : step === "job" ? (
      <div className="mobile-screen">
        <MobileHeader title="Assignment" back={() => setStep("dashboard")} />
        <div className="worker-job-map">
          <div className="map-road one" />
          <div className="map-road two" />
          <MapPin size={26} fill="currentColor" />
        </div>
        <div className="job-detail-body">
          <div className="job-status-row">
            <span>CONFIRMED</span>
            <small>SAT-240619</small>
          </div>
          <h1>Standard Servicing · Hyundai Creta</h1>
          <p className="job-sub">Thursday, 10:00 AM · 120 minutes</p>
          <div className="customer-line">
            <div className="avatar light">AK</div>
            <span>
              <strong>Arjun Khanna</strong>
              <small>Customer since 2024 · 8 services</small>
            </span>
            <button>
              <Phone size={17} />
            </button>
          </div>
          <div className="detail-block">
            <MapPin size={18} />
            <span>
              <strong>Maple Tower, Hiranandani Gardens</strong>
              <p>Basement B2 · Bay 48 · Powai, Mumbai</p>
            </span>
          </div>
          <button className="navigation-button">
            <Navigation size={17} /> Start navigation <span>3.2 km</span>
          </button>
          <h3>Service checklist preview</h3>
          <ul className="preview-list">
            <li>
              <Check size={14} /> Engine oil and filter change
            </li>
            <li>
              <Check size={14} /> Brake inspection
            </li>
            <li>
              <Check size={14} /> Multi-point check
            </li>
            <li>
              <Video size={14} /> Live bodycam required
            </li>
          </ul>
          <div className="earn-strip">
            <Banknote size={18} />
            <span>Estimated earnings</span>
            <strong>₹620</strong>
          </div>
        </div>
        <div className="dual-action">
          <button>Reject</button>
          <PrimaryButton onClick={() => setStep("verify")}>Accept job</PrimaryButton>
        </div>
      </div>
    ) : step === "verify" ? (
      <div className="mobile-screen verify-screen">
        <MobileHeader title="Start service" back={() => setStep("job")} />
        <div className="screen-body">
          <div className="worker-stepper">
            <span className="done">
              <Check size={12} />
            </span>
            <i />
            <span className="active">2</span>
            <i />
            <span>3</span>
            <div>Arrived</div>
            <div>Verify</div>
            <div>Go live</div>
          </div>
          <div className="screen-heading">
            <span className="eyebrow">AT CUSTOMER LOCATION</span>
            <h1>Safety check before start</h1>
            <p>Complete all steps with the customer present.</p>
          </div>
          <div className="otp-verify-card">
            <ShieldCheck size={21} />
            <div>
              <strong>Customer OTP verified</strong>
              <p>Consent captured at 10:01 AM</p>
            </div>
            <CheckCircle2 size={19} />
          </div>
          <h3 className="block-title">Camera readiness</h3>
          {[
            ["Camera mounted securely", "Chest mount · clear line of sight"],
            ["Battery & storage", "92% battery · 4h 12m available"],
            ["Live connection test", "Strong 5G · 18 Mbps"],
            ["Customer privacy reminder", "No private areas or faces in frame"],
          ].map(([title, sub], i) => (
            <button
              key={title}
              className={cx("camera-check", checks[i] && "checked")}
              onClick={() => setChecks(checks.map((v, n) => (n === i ? !v : v)))}
            >
              <span>{checks[i] && <Check size={14} />}</span>
              <div>
                <strong>{title}</strong>
                <small>{sub}</small>
              </div>
              {i === 2 && <Wifi size={16} />}
            </button>
          ))}
          <div className="privacy-warning">
            <Camera size={18} />
            <p>
              <strong>Recording indicator must remain visible.</strong> Pause and report if the
              camera cannot operate safely.
            </p>
          </div>
        </div>
        <div className="sticky-action">
          <PrimaryButton onClick={() => setStep("session")} disabled={!checks.every(Boolean)}>
            <Radio size={16} /> Start live session
          </PrimaryButton>
        </div>
      </div>
    ) : step === "session" ? (
      <div className="mobile-screen worker-session">
        <div className="session-head">
          <div>
            <span>
              <i /> LIVE TO CUSTOMER
            </span>
            <h1>Standard Servicing · 00:42:18</h1>
          </div>
          <button>
            <Headphones size={18} />
          </button>
        </div>
        <div className="session-camera-status">
          <Camera size={19} />
          <div>
            <strong>Camera connected</strong>
            <small>SPK-C392 · 5G · Battery 81%</small>
          </div>
          <BadgeCheck size={18} />
        </div>
        <div className="session-progress">
          <span>
            {tasks.filter(Boolean).length} OF {tasks.length} TASKS
          </span>
          <strong>{Math.round((tasks.filter(Boolean).length / tasks.length) * 100)}%</strong>
          <div>
            <i style={{ width: `${(tasks.filter(Boolean).length / tasks.length) * 100}%` }} />
          </div>
        </div>
        <div className="checklist-live">
          {[
            "Pre-service vehicle inspection",
            "Rinse vehicle",
            "Apply pH-neutral foam",
            "Clean exterior panels",
            "Clean windows",
            "Clean wheels and tyres",
            "Hand dry vehicle",
            "Final quality inspection",
          ].map((item, i) => (
            <button
              key={item}
              className={cx(
                tasks[i] && "done",
                !tasks[i] && i === tasks.findIndex((task) => !task) && "active",
              )}
              onClick={() => setTasks(tasks.map((value, index) => (index === i ? !value : value)))}
            >
              <span>{tasks[i] ? <Check size={14} /> : i + 1}</span>
              <div>
                <strong>{item}</strong>
                <small>
                  {tasks[i]
                    ? "Completed"
                    : i === tasks.findIndex((task) => !task)
                      ? "Tap when complete"
                      : "Not started"}
                </small>
              </div>
              {!tasks[i] && i === tasks.findIndex((task) => !task) && (
                <span className="live-mini">ACTIVE</span>
              )}
            </button>
          ))}
        </div>
        <button className="issue-button">
          <AlertCircle size={17} /> Report an issue
        </button>
        <div className="sticky-action">
          <PrimaryButton onClick={() => setStep("earnings")} disabled={!tasks.every(Boolean)}>
            <CheckCircle2 size={16} />{" "}
            {tasks.every(Boolean)
              ? "Upload evidence & complete"
              : `Complete ${tasks.filter((task) => !task).length} mandatory tasks`}
          </PrimaryButton>
        </div>
      </div>
    ) : step === "earnings" ? (
      <div className="mobile-screen with-nav">
        <MobileHeader title="Earnings" back={() => setStep("dashboard")} />
        <div className="earnings-hero">
          <span>THIS WEEK</span>
          <h1>₹8,420</h1>
          <p>
            <b>+12%</b> from last week
          </p>
        </div>
        <div className="payout-card">
          <span>
            <WalletCards size={19} />
          </span>
          <div>
            <strong>Next payout</strong>
            <small>Monday, 23 June</small>
          </div>
          <b>₹6,580</b>
        </div>
        <div className="earnings-chart">
          {[42, 65, 48, 82, 70, 94, 58].map((height, index) => (
            <span key={index}>
              <i style={{ height: `${height}%` }} />
              <small>{["M", "T", "W", "T", "F", "S", "S"][index]}</small>
            </span>
          ))}
        </div>
        <div className="worker-stats">
          <div>
            <small>PENDING</small>
            <strong>₹1,860</strong>
            <span>3 payments</span>
          </div>
        </div>
        <div className="section-title">
          <h2>Job history</h2>
          <button>See all</button>
        </div>
        {["Standard Servicing · Creta", "Advance Servicing · City", "Standard Servicing · Baleno"].map((job, i) => (
          <div className="history-row" key={job}>
            <span>
              <Sparkles size={17} />
            </span>
            <div>
              <strong>{job}</strong>
              <small>{i === 0 ? "Today, 12:04 PM" : "Wed, 18 Jun"}</small>
            </div>
            <b>+₹{[620, 340, 480][i]}</b>
          </div>
        ))}
        <WorkerBottomNav active="earnings" navigate={setStep} />
      </div>
    ) : (
      <div className="mobile-screen with-nav">
        <MobileHeader title="Worker profile" />
        <div className="worker-profile-hero">
          <div className="avatar">RM</div>
          <h1>Rahul More</h1>
          <p>Worker ID SPK-1842 · Verified professional</p>
          <span>
            <BadgeCheck size={14} /> Identity & documents verified
          </span>
        </div>
        <div className="profile-summary">
          <div>
            <strong>4.8</strong>
            <span>Rating</span>
          </div>
          <div>
            <strong>862</strong>
            <span>Jobs</span>
          </div>
          <div>
            <strong>98%</strong>
            <span>Completion</span>
          </div>
        </div>
        <div className="settings-list worker-settings">
          {[
            [MapPin, "Service areas", "Seawoods, Nerul, Vashi, Belapur"],
            [Sparkles, "Skills", "Standard, advance servicing"],
            [ShieldCheck, "Training & guidelines", "All 6 modules complete"],
            [ReceiptText, "Documents", "Aadhaar, licence, police verification"],
            [Bell, "Notifications", "Job requests and payout alerts"],
            [Headphones, "Help & support", "Operations helpline"],
          ].map(([Icon, title, sub]) => {
            const ItemIcon = Icon as typeof MapPin;
            return (
              <button key={String(title)}>
                <ItemIcon size={18} />
                <span>
                  <strong>{String(title)}</strong>
                  <small>{String(sub)}</small>
                </span>
                <ChevronRight size={16} />
              </button>
            );
          })}
        </div>
        <WorkerBottomNav active="profile" navigate={setStep} />
      </div>
    );

  return (
    <main className="worker-workspace">
      <div className="workspace-intro">
        <span className="workspace-eyebrow">WORKER EXPERIENCE</span>
        <h1>Operational clarity, one job at a time.</h1>
        <p>
          Designed for fast scanning outdoors, explicit compliance checks, and reliable task
          handoffs.
        </p>
        <div className="worker-flow-tabs">
          {(Object.keys(labels) as WorkerStep[]).map((id, i) => (
            <button key={id} className={cx(step === id && "active")} onClick={() => setStep(id)}>
              <span>0{i + 1}</span>
              {labels[id]}
            </button>
          ))}
        </div>
        <div className="worker-principles">
          <div>
            <ShieldCheck size={18} />
            <span>
              <strong>Consent before camera</strong>
              <small>OTP creates an auditable handoff.</small>
            </span>
          </div>
          <div>
            <Wifi size={18} />
            <span>
              <strong>Connectivity is explicit</strong>
              <small>No hidden camera failure states.</small>
            </span>
          </div>
          <div>
            <CheckCircle2 size={18} />
            <span>
              <strong>Proof before closure</strong>
              <small>Checklist and evidence are required.</small>
            </span>
          </div>
        </div>
      </div>
      <PhoneFrame label={`Worker · ${labels[step]}`}>{screen}</PhoneFrame>
    </main>
  );
}

const adminModuleData: Record<
  string,
  { metrics: string[][]; columns: string[]; rows: string[][] }
> = {
  Bookings: {
    metrics: [
      ["Total bookings", "128", "+14% this week"],
      ["Active now", "20", "18 cameras connected"],
      ["Awaiting worker", "4", "Assignment needed"],
      ["Cancelled", "6", "4.7% cancellation"],
    ],
    columns: ["Booking", "Customer", "Vehicle", "Service", "Worker", "Amount", "Payment", "Status"],
    rows: [
      [
        "SAT-240619",
        "Aarav Mehta",
        "Hyundai Creta",
        "Standard Servicing",
        "Rahul More",
        "₹3,112",
        "Paid",
        "In service",
      ],
      [
        "SAT-240621",
        "Riya Shah",
        "Honda City",
        "Advance Servicing",
        "Sanjay Patil",
        "₹6,112",
        "Paid",
        "Arrived",
      ],
      [
        "SAT-240624",
        "Karan Patel",
        "Tata Nexon",
        "Standard Servicing",
        "Unassigned",
        "₹3,112",
        "Pending",
        "Awaiting worker",
      ],
      [
        "SAT-240627",
        "Ananya Desai",
        "Kia Seltos",
        "Advance Servicing",
        "Imran Khan",
        "₹6,112",
        "Paid",
        "Attention",
      ],
      [
        "SAT-240630",
        "Nikhil Jain",
        "Tata Harrier",
        "Standard Servicing",
        "Pooja Kale",
        "₹3,112",
        "Paid",
        "En route",
      ],
    ],
  },
  Customers: {
    metrics: [
      ["Total customers", "2,840", "+186 this month"],
      ["Repeat rate", "64%", "+7% vs May"],
      ["Avg. spend", "₹1,486", "Per booking"],
      ["At-risk", "18", "Needs outreach"],
    ],
    columns: [
      "Customer",
      "Contact",
      "Joined",
      "Bookings",
      "Total spend",
      "Favourite service",
      "Status",
    ],
    rows: [
      [
        "Aarav Mehta",
        "+91 98765 43210",
        "12 Jan 2024",
        "8",
        "₹12,640",
        "Standard Servicing",
        "Active",
      ],
      [
        "Riya Shah",
        "+91 98203 11842",
        "8 Mar 2024",
        "12",
        "₹18,920",
        "Advance Servicing",
        "Active",
      ],
      [
        "Karan Patel",
        "+91 97691 40218",
        "19 Aug 2024",
        "5",
        "₹8,240",
        "Standard Servicing",
        "Active",
      ],
      ["Ananya Desai", "+91 99870 31761", "2 Feb 2025", "3", "₹7,499", "Advance Servicing", "New"],
      ["Nikhil Jain", "+91 90042 71882", "22 Apr 2024", "1", "₹2,999", "Standard Servicing", "Inactive"],
    ],
  },
  Workers: {
    metrics: [
      ["Verified workers", "64", "100% verified"],
      ["Online", "46", "8 available"],
      ["Avg. rating", "4.8", "Across 6,420 jobs"],
      ["Payout due", "₹1.84L", "Monday cycle"],
    ],
    columns: [
      "Worker",
      "Worker ID",
      "Contact",
      "Service area",
      "Availability",
      "Active job",
      "Jobs",
      "Rating",
      "Earnings",
    ],
    rows: [
      [
        "Rahul More",
        "SPK-1842",
        "+91 98701 22018",
        "Seawoods",
        "On job",
        "SAT-240619",
        "862",
        "4.9",
        "₹48,620",
      ],
      [
        "Sanjay Patil",
        "SPK-1771",
        "+91 98190 40210",
        "Nerul",
        "On job",
        "SAT-240621",
        "744",
        "4.8",
        "₹42,180",
      ],
      [
        "Pooja Kale",
        "SPK-1928",
        "+91 99302 74820",
        "Vashi",
        "Available",
        "—",
        "508",
        "4.9",
        "₹36,940",
      ],
      [
        "Imran Khan",
        "SPK-1684",
        "+91 97690 18422",
        "Belapur",
        "Attention",
        "SAT-240627",
        "921",
        "4.7",
        "₹51,280",
      ],
    ],
  },
  Services: {
    metrics: [
      ["Active services", "19", "4 categories"],
      ["Add-ons", "8", "62% attachment"],
      ["Avg. order", "₹1,486", "+₹126 this month"],
      ["Inactive", "2", "Under review"],
    ],
    columns: ["Service", "Category", "Hatchback", "Sedan", "SUV", "Duration", "Add-ons", "Status"],
    rows: services.map((service) => [
      service.name,
      service.category,
      `₹${Math.max(299, service.price - 150)}`,
      `₹${service.price}`,
      `₹${service.price + 200}`,
      service.duration,
      service.category === "Add-on" ? "—" : "2 available",
      "Active",
    ]),
  },
  Payments: {
    metrics: [
      ["Gross revenue", "₹6.82L", "+18% this month"],
      ["Worker payouts", "₹2.46L", "36% of revenue"],
      ["Pending", "₹38,420", "12 transactions"],
      ["Refunds", "₹12,640", "1.8% of revenue"],
    ],
    columns: [
      "Transaction",
      "Booking",
      "Customer",
      "Method",
      "Gross",
      "Worker payout",
      "Status",
      "Date",
    ],
    rows: [
      [
        "TXN-892104",
        "SAT-240619",
        "Aarav Mehta",
        "UPI",
        "₹1,212",
        "₹620",
        "Captured",
        "19 Jun, 9:42",
      ],
      [
        "TXN-892118",
        "SAT-240621",
        "Riya Shah",
        "Visa •4821",
        "₹1,412",
        "₹740",
        "Captured",
        "19 Jun, 9:58",
      ],
      [
        "TXN-892126",
        "SAT-240624",
        "Karan Patel",
        "UPI",
        "₹1,648",
        "₹810",
        "Pending",
        "19 Jun, 10:04",
      ],
      ["TXN-891842", "SAT-240404", "Nikhil Jain", "UPI", "₹948", "—", "Refunded", "18 Jun, 17:22"],
    ],
  },
  Issues: {
    metrics: [
      ["Open issues", "12", "3 high priority"],
      ["Camera", "4", "2 reconnecting"],
      ["Payment", "3", "1 needs action"],
      ["Avg. resolution", "42m", "−8m this week"],
    ],
    columns: [
      "Issue",
      "Booking",
      "Reported by",
      "Category",
      "Priority",
      "Date",
      "Owner",
      "Resolution",
    ],
    rows: [
      [
        "ISS-2048",
        "SAT-240627",
        "System",
        "Camera disconnected",
        "High",
        "19 Jun, 10:18",
        "Neha Shah",
        "Investigating",
      ],
      [
        "ISS-2044",
        "SAT-240614",
        "Customer",
        "Delayed booking",
        "Medium",
        "19 Jun, 9:55",
        "Amit Rao",
        "Customer notified",
      ],
      [
        "ISS-2039",
        "SAT-240598",
        "Worker",
        "Vehicle damage noted",
        "High",
        "18 Jun, 16:22",
        "Neha Shah",
        "Evidence review",
      ],
      [
        "ISS-2034",
        "SAT-240571",
        "Customer",
        "Payment failure",
        "Low",
        "18 Jun, 11:04",
        "Finance",
        "Resolved",
      ],
    ],
  },
};

function AdminModule({ tab }: { tab: string }) {
  const [filter, setFilter] = useState("All");
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  if (tab === "Live monitoring") {
    return (
      <div className="admin-module">
        <div className="module-heading">
          <div>
            <h2>Active service sessions</h2>
            <p>Camera values and footage are simulated in this prototype.</p>
          </div>
          <div className="filter-cluster">
            <button className="active">All 20</button>
            <button>Connected 18</button>
            <button>Attention 2</button>
          </div>
        </div>
        <div className="monitor-grid">
          {[
            [
              "SAT-240619",
              "Rahul More",
              "Aarav Mehta",
              "Hyundai Creta",
              "Standard Servicing",
              "42:18",
              "Strong · 5G",
              true,
            ],
            [
              "SAT-240621",
              "Sanjay Patil",
              "Riya Shah",
              "Honda City",
              "Advance Servicing",
              "18:04",
              "Strong · 5G",
              true,
            ],
            [
              "SAT-240627",
              "Imran Khan",
              "Ananya Desai",
              "Kia Seltos",
              "31:52",
              "Reconnecting",
              false,
            ],
          ].map((session) => (
            <article className="monitor-session-card" key={String(session[0])}>
              <div className="monitor-video">
                <img src={bodycamPov} alt="Simulated first-person service footage" />
                <span className={cx("session-live", session[7] && "active")}>
                  {session[7] ? "SIMULATED LIVE" : "STREAM UNAVAILABLE"}
                </span>
              </div>
              <div className="monitor-session-copy">
                <span>
                  {session[0]} · {session[5]}
                </span>
                <h3>{session[4]}</h3>
                <p>
                  {session[1]} · {session[2]}
                </p>
                <small>{session[3]}</small>
                <div>
                  <span>
                    <Wifi size={14} /> {session[6]}
                  </span>
                  <button>Open session</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }
  if (tab === "Reports") {
    return (
      <div className="admin-module">
        <div className="module-heading">
          <div>
            <h2>Performance reports</h2>
            <p>Weekly and monthly operational summaries.</p>
          </div>
          <button className="admin-primary">
            <ReceiptText size={15} /> Download report
          </button>
        </div>
        <div className="report-grid">
          <div className="panel chart-panel">
            <h3>Revenue · June</h3>
            <strong>₹6.82L</strong>
            <div className="admin-bars">
              {[44, 61, 52, 78, 66, 88, 72, 95, 82, 91].map((value, index) => (
                <i key={index} style={{ height: `${value}%` }} />
              ))}
            </div>
          </div>
          <div className="panel category-panel">
            <h3>Revenue by service</h3>
            {[
              ["Advance Servicing", "58%", "₹3.96L"],
              ["Standard Servicing", "34%", "₹2.32L"],
              ["Add-ons", "8%", "₹54K"],
            ].map((row) => (
              <div key={row[0]}>
                <span>{row[0]}</span>
                <i>
                  <b style={{ width: row[1] }} />
                </i>
                <strong>{row[2]}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (tab === "Settings") {
    return (
      <div className="admin-module">
        <div className="module-heading">
          <div>
            <h2>Operations settings</h2>
            <p>Prototype controls; no external integration is connected.</p>
          </div>
        </div>
        <div className="settings-grid">
          {[
            ["Service zones", "Seawoods, Nerul, Vashi, Belapur, Airoli and Ghansoli"],
            ["Allocation rules", "Skill, distance and worker availability"],
            ["Camera policy", "Consent required; audio off by default"],
            ["Payment capture", "Full prepayment at booking · decision pending"],
            ["Notifications", "SMS, WhatsApp and in-app booking alerts"],
            ["Admin access", "12 members · role-based permissions"],
          ].map(([title, copy]) => (
            <button className="panel" key={title}>
              <Settings size={19} />
              <span>
                <strong>{title}</strong>
                <small>{copy}</small>
              </span>
              <ChevronRight size={17} />
            </button>
          ))}
        </div>
      </div>
    );
  }
  const data = adminModuleData[tab] || adminModuleData.Bookings;
  const rows =
    filter === "All"
      ? data.rows
      : data.rows.filter((row) => row.join(" ").toLowerCase().includes(filter.toLowerCase()));
  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {data.metrics.map(([label, value, sub], index) => (
          <div className={cx("metric-card", index === 2 && "warning")} key={label}>
            <span>
              {index === 0 ? (
                <TrendingUp size={19} />
              ) : index === 1 ? (
                <UserCheck size={19} />
              ) : index === 2 ? (
                <AlertCircle size={19} />
              ) : (
                <ReceiptText size={19} />
              )}
            </span>
            <small>{label}</small>
            <h2>{value}</h2>
            <p>{sub}</p>
          </div>
        ))}
      </div>
      <div className="panel data-module-panel">
        <div className="module-heading">
          <div>
            <h2>{tab} directory</h2>
            <p>Realistic simulated Mumbai operations data.</p>
          </div>
          <div className="module-tools">
            <button>
              <Search size={15} /> Search
            </button>
            {["All", "Active", "Pending", "Attention"].map((item) => (
              <button
                key={item}
                className={cx(filter === item && "active")}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="admin-table-scroll">
          <table>
            <thead>
              <tr>
                {data.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row[0]}
                  className={cx(selectedRow === row[0] && "selected")}
                  onClick={() => setSelectedRow(row[0])}
                >
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`}>
                      <strong>{cell}</strong>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="admin-empty">
            <Search size={24} />
            <strong>No matching records</strong>
            <p>Try another status filter.</p>
          </div>
        )}
      </div>
      {selectedRow && (
        <div className="selection-drawer">
          <div>
            <span>SELECTED RECORD</span>
            <h3>{selectedRow}</h3>
            <p>Review details, assignment, status history and operational notes.</p>
          </div>
          <button>Open detail</button>
          <button>Manage</button>
          <button onClick={() => setSelectedRow(null)}>
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

function AdminDashboard() {
  const [tab, setTab] = useState("Overview");
  const [selected, setSelected] = useState("SAT-240619");
  const tabs = [
    "Overview",
    "Bookings",
    "Customers",
    "Workers",
    "Services",
    "Live monitoring",
    "Payments",
    "Reports",
    "Issues",
    "Settings",
  ];
  return (
    <main className="admin-canvas">
      <aside className="admin-sidebar">
        <Logo />
        <div className="admin-nav-label">OPERATIONS</div>
        <nav>
          {tabs.map((item) => {
            const icons = {
              Overview: Gauge,
              Bookings: ReceiptText,
              Customers: UserRound,
              Workers: UsersRound,
              Services: Sparkles,
              "Live monitoring": Video,
              Payments: WalletCards,
              Reports: History,
              Issues: AlertCircle,
              Settings: SlidersHorizontal,
            };
            const I = icons[item as keyof typeof icons];
            return (
              <button
                key={item}
                className={cx(tab === item && "active")}
                onClick={() => setTab(item)}
              >
                <I size={18} />
                {item}
                {item === "Issues" && <b>3</b>}
              </button>
            );
          })}
        </nav>
        <div className="admin-user">
          <div className="avatar">NS</div>
          <span>
            <strong>Neha Shah</strong>
            <small>Operations admin</small>
          </span>
          <MoreHorizontal size={17} />
        </div>
      </aside>
      <section className="admin-main">
        <header className="admin-header">
          <div>
            <h1>{tab}</h1>
            <p>Thursday, 19 June 2025 · Mumbai operations</p>
          </div>
          <div>
            <button className="admin-search">
              <Search size={16} /> Search booking, customer…
            </button>
            <button className="icon-button">
              <Bell size={18} />
              <i />
            </button>
            <button className="admin-primary">
              <Plus size={16} /> Create booking
            </button>
          </div>
        </header>
        <div className="admin-content">
          {tab === "Overview" ? (
            <>
              <div className="ops-banner">
                <div>
                  <span className="pulse-dot" />
                  <strong>Operations healthy</strong>
                  <p>18 of 20 active cameras connected · 94% on-time arrivals</p>
                </div>
                <button onClick={() => setTab("Live monitoring")}>
                  Open live monitor <ArrowRight size={15} />
                </button>
              </div>
              <div className="metric-grid">
                {[
                  ["Bookings today", "128", "+14%", ReceiptText],
                  ["Active services", "20", "18 live", Radio],
                  ["Workers online", "46", "8 available", UsersRound],
                  ["Revenue today", "₹1.86L", "+18%", IndianRupee],
                  ["Customer rating", "4.8 / 5", "2,186 reviews", Star],
                  ["Exceptions", "3", "Needs review", AlertCircle],
                ].map(([label, value, sub, Icon], i) => {
                  const MIcon = Icon as typeof ReceiptText;
                  return (
                    <div
                      className={cx("metric-card", String(label) === "Exceptions" && "warning")}
                      key={String(label)}
                    >
                      <span>
                        <MIcon size={19} />
                      </span>
                      <small>{String(label)}</small>
                      <h2>{String(value)}</h2>
                      <p>
                        {i === 0 && <ArrowRight size={13} />}
                        {String(sub)}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="overview-insights">
                <WeeklyBookingsChart />
                <RevenueChart />
                <div className="panel activity-panel">
                  <h3>Service mix</h3>
                  {[
                    ["Advance Servicing", "58%"],
                    ["Standard Servicing", "34%"],
                    ["Add-ons", "8%"],
                  ].map((row) => (
                    <div key={row[0]}>
                      <span>{row[0]}</span>
                      <strong>{row[1]}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="admin-grid">
                <div className="bookings-panel panel">
                  <div className="panel-head">
                    <div>
                      <h2>Live & upcoming bookings</h2>
                      <p>Prioritised by operational attention</p>
                    </div>
                    <div>
                      <button>
                        <SlidersHorizontal size={15} /> Filter
                      </button>
                      <button>View all</button>
                    </div>
                  </div>
                  <div className="booking-tabs">
                    <button className="active">
                      All <b>38</b>
                    </button>
                    <button>
                      Active <b>20</b>
                    </button>
                    <button>
                      Awaiting worker <b>4</b>
                    </button>
                    <button>
                      Delayed <b>2</b>
                    </button>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>Booking</th>
                        <th>Customer / vehicle</th>
                        <th>Schedule</th>
                        <th>Worker</th>
                        <th>Camera</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [
                          "SAT-240619",
                          "Arjun Khanna",
                          "Hyundai Creta",
                          "10:00 AM",
                          "Rahul More",
                          "Live · 42m",
                          "In service",
                        ],
                        [
                          "SAT-240621",
                          "Maya Iyer",
                          "Honda City",
                          "10:30 AM",
                          "Sanjay Patil",
                          "Ready",
                          "Arrived",
                        ],
                        [
                          "SAT-240624",
                          "Kabir Mehta",
                          "Tata Nexon",
                          "11:00 AM",
                          "Unassigned",
                          "—",
                          "Assign",
                        ],
                        [
                          "SAT-240627",
                          "Rhea D’Souza",
                          "Maruti Baleno",
                          "9:30 AM",
                          "Imran Khan",
                          "Reconnecting",
                          "Attention",
                        ],
                        [
                          "SAT-240630",
                          "Nikhil Jain",
                          "Kia Seltos",
                          "11:30 AM",
                          "Pooja Kale",
                          "Ready",
                          "En route",
                        ],
                      ].map((row, i) => (
                        <tr
                          key={row[0]}
                          className={cx(selected === row[0] && "selected")}
                          onClick={() => setSelected(row[0])}
                        >
                          <td>
                            <strong>{row[0]}</strong>
                            <small>{i % 2 ? "Advance Servicing" : "Standard Servicing"}</small>
                          </td>
                          <td>
                            <strong>{row[1]}</strong>
                            <small>{row[2]}</small>
                          </td>
                          <td>
                            <strong>{row[3]}</strong>
                            <small>Today</small>
                          </td>
                          <td>
                            <span className="table-worker">
                              <i>
                                {row[4]
                                  .split(" ")
                                  .map((p) => p[0])
                                  .join("")
                                  .slice(0, 2)}
                              </i>
                              <strong>{row[4]}</strong>
                            </span>
                          </td>
                          <td>
                            <span
                              className={cx(
                                "camera-status",
                                row[5].includes("Live") && "live",
                                row[5].includes("Reconnect") && "warning",
                              )}
                            >
                              <Camera size={13} />
                              {row[5]}
                            </span>
                          </td>
                          <td>
                            <span
                              className={cx("status-pill", row[6].toLowerCase().replace(" ", "-"))}
                            >
                              {row[6]}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="exceptions-row">
                <div className="panel exception-card">
                  <span className="exception-icon amber">
                    <Timer size={18} />
                  </span>
                  <div>
                    <span>DELAYED ARRIVAL</span>
                    <strong>SAT-240614 · 18 min late</strong>
                    <p>Customer notified automatically</p>
                  </div>
                  <button>
                    Review <ChevronRight size={15} />
                  </button>
                </div>
                <div className="panel exception-card">
                  <span className="exception-icon red">
                    <WifiOff size={18} />
                  </span>
                  <div>
                    <span>CAMERA CONNECTION</span>
                    <strong>SAT-240627 · Reconnecting</strong>
                    <p>Offline for 2m 14s</p>
                  </div>
                  <button>
                    Open <ChevronRight size={15} />
                  </button>
                </div>
                <div className="panel exception-card">
                  <span className="exception-icon blue">
                    <MessageSquareText size={18} />
                  </span>
                  <div>
                    <span>NEW COMPLAINT</span>
                    <strong>Service quality · Medium</strong>
                    <p>Evidence package attached</p>
                  </div>
                  <button>
                    Assign <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <AdminModule tab={tab} />
          )}
        </div>
      </section>
    </main>
  );
}

function EndToEndFlow({ openCustomer }: { openCustomer: () => void }) {
  const phases = [
    {
      number: "01",
      title: "Discover & configure",
      text: "Customer browses services, selects a vehicle, package, address and available slot.",
      tags: ["No login", "Vehicle-aware price"],
      icon: Search,
    },
    {
      number: "02",
      title: "Authenticate & pay",
      text: "Login appears at commitment. Customer verifies OTP, reviews transparent pricing and pays.",
      tags: ["OTP gate", "UPI / card"],
      icon: CreditCard,
    },
    {
      number: "03",
      title: "Assign & prepare",
      text: "Ops allocates a verified professional. Worker accepts, navigates, arrives and validates consent.",
      tags: ["Identity match", "Customer OTP"],
      icon: UsersRound,
    },
    {
      number: "04",
      title: "Watch live service",
      text: "Bodycam identity, connection health, checklist progress and service updates stay visible.",
      tags: ["Encrypted live feed", "Recovery states"],
      icon: Video,
    },
    {
      number: "05",
      title: "Verify & close",
      text: "Worker uploads evidence. Customer reviews completion, invoice and rating; ops can audit.",
      tags: ["Evidence package", "Service history"],
      icon: BadgeCheck,
    },
  ];
  return (
    <main className="flow-page">
      <div className="page-hero">
        <span className="workspace-eyebrow">END-TO-END USER FLOW</span>
        <h1>
          One transparent service journey.
          <br />
          Three connected products.
        </h1>
        <p>
          The shared booking record connects customer trust, worker action, and operational
          oversight from intent to closure.
        </p>
        <PrimaryButton onClick={openCustomer}>
          Open customer walkthrough <ArrowRight size={17} />
        </PrimaryButton>
      </div>
      <div className="flow-lane">
        {phases.map((phase, i) => {
          const I = phase.icon;
          return (
            <div className="flow-phase" key={phase.number}>
              <div className="flow-number">
                {phase.number}
                <span>{i < phases.length - 1 && <ArrowRight size={16} />}</span>
              </div>
              <div className="flow-icon">
                <I size={22} />
              </div>
              <h2>{phase.title}</h2>
              <p>{phase.text}</p>
              <div>
                {phase.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className="handoff-grid">
        <div>
          <span>CUSTOMER</span>
          <h3>“I know who is coming, what’s happening, and what I paid for.”</h3>
          <p>Discovery · Booking · Tracking · Live view · Evidence</p>
        </div>
        <div>
          <span>WORKER</span>
          <h3>“I know the next action and can prove quality safely.”</h3>
          <p>Assignment · Consent · Camera check · Checklist · Earnings</p>
        </div>
        <div>
          <span>OPERATIONS</span>
          <h3>“I can intervene before an exception becomes a complaint.”</h3>
          <p>Allocation · Monitoring · Exceptions · Resolution · Closure</p>
        </div>
      </div>
      <section className="edge-section">
        <div>
          <span className="workspace-eyebrow">EDGE CASES</span>
          <h2>Designed recovery, not dead ends.</h2>
        </div>
        <div className="edge-grid">
          {[
            [
              MapPin,
              "Unserviceable location",
              "Save interest and show nearest available zones; no false promise.",
            ],
            [
              UsersRound,
              "No worker available",
              "Offer next available slot or notify when capacity opens.",
            ],
            [Timer, "Delayed arrival", "Live ETA, proactive message, reschedule or support."],
            [
              WifiOff,
              "Camera interruption",
              "Preserve checklist, retry visibly, log offline duration.",
            ],
            [
              CreditCard,
              "Payment failure",
              "Retain slot briefly and allow method change or retry.",
            ],
            [Clock3, "Service extension", "Customer approves scope, time and price before work."],
          ].map(([Icon, title, text]) => {
            const EIcon = Icon as typeof MapPin;
            return (
              <article key={String(title)}>
                <EIcon size={20} />
                <div>
                  <strong>{String(title)}</strong>
                  <p>{String(text)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function QuestionsPage() {
  const questions = [
    [
      "Camera retention",
      "The prototype states evidence is available for 7 days. Confirm legal, privacy and dispute-retention requirements.",
    ],
    [
      "Audio policy",
      "Assumed audio is off by default. Confirm whether audio is ever enabled and how consent is recorded.",
    ],
    [
      "Cancellation fees",
      "No cancellation policy or fee has been invented. Define cutoff windows and worker compensation.",
    ],
    [
      "Service extension",
      "Assumed any extra time or material requires explicit customer approval before work proceeds.",
    ],
    [
      "Worker allocation",
      "Prototype supports manual reassignment. Confirm dispatch logic, service radius and skill matching.",
    ],
    [
      "Payment capture",
      "Assumed full prepayment at checkout. Confirm pre-authorisation, cash support, refunds and failed jobs.",
    ],
  ];
  return (
    <main className="questions-page">
      <div className="page-hero compact">
        <span className="workspace-eyebrow">OPEN QUESTIONS & ASSUMPTIONS</span>
        <h1>Decisions to validate before production.</h1>
        <p>
          The prototype marks uncertain policy rather than turning pending decisions into product
          behavior.
        </p>
      </div>
      <div className="question-summary">
        <div>
          <strong>6</strong>
          <span>Product decisions</span>
        </div>
        <p>
          <AlertCircle size={18} />
          None block the founder walkthrough; all affect production requirements.
        </p>
      </div>
      <div className="questions-grid">
        {questions.map(([title, text], i) => (
          <article key={title}>
            <span>Q{i + 1}</span>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <button>
                Add client decision <Plus size={15} />
              </button>
            </div>
          </article>
        ))}
      </div>
      <section className="assumptions-table">
        <div>
          <h2>Prototype assumptions</h2>
          <p>Used to make the demonstration coherent—not final business rules.</p>
        </div>
        <table>
          <tbody>
            <tr>
              <th>Launch market</th>
              <td>Mumbai, beginning with Powai and adjacent service zones</td>
              <td>
                <span className="status-pill in-service">Demo only</span>
              </td>
            </tr>
            <tr>
              <th>Authentication</th>
              <td>Indian mobile number and 4-digit OTP at booking</td>
              <td>
                <span className="status-pill arrived">Validate</span>
              </td>
            </tr>
            <tr>
              <th>Camera consent</th>
              <td>Captured with customer OTP at worker arrival</td>
              <td>
                <span className="status-pill attention">Legal review</span>
              </td>
            </tr>
            <tr>
              <th>Service evidence</th>
              <td>Before/after photos, checklist timestamps and session metadata</td>
              <td>
                <span className="status-pill arrived">Validate</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}

export default function App() {
  const [role, setRole] = useState<Role>("customer");
  return (
    <div className="app-shell">
      <AppHeader role={role} setRole={setRole} />
      {role === "customer" && <CustomerApp />}
      {role === "worker" && <WorkerApp />}
      {role === "admin" && <AdminDashboard />}
      {role === "flow" && <EndToEndFlow openCustomer={() => setRole("customer")} />}
      {role === "questions" && <QuestionsPage />}
    </div>
  );
}
