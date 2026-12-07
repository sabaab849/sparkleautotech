import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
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
  Globe,
  Headphones,
  History,
  Home,
  LocateFixed,
  LogOut,
  MapPin,
  MapPinned,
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
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  Timer,
  UserRound,
  UsersRound,
  Video,
  Wifi,
  WifiOff,
  Wrench,
  X,
  Zap,
  Ban,
  CircleDot,
  FileSearch,
  Clipboard,
  ThumbsUp,
  ThumbsDown,
  ImageIcon,
} from "lucide-react";
import {
  vehicles,
  vehicleCatalogue,
  services,
  addresses,
  demoBookings,
  demoInspectionItems,
  type Vehicle,
  type Service,
  type CameraState,
  type InspectionItem,
  type BookingStatus,
  type FullBooking,
} from "@sparkle/shared-types";
import { Logo, PrimaryButton, cx } from "@sparkle/shared-ui";
import serviceImage from "./assets/sparkle-professional.png";
import bodycamPov from "./assets/bodycam-pov.png";

const customerServices = services.filter(
  (s) => s.id === "standard-servicing" || s.id === "advance-servicing"
);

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
type CustomerRoute = CustomerStep | "bookings" | "profile" | "garage" | "inspection" | "reschedule" | "cancel";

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
        [CarFront, "Garage", "garage"],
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
            <strong>Bandra, Mumbai</strong>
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
        Search servicing, packages, add-ons…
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
          <h2>Popular near Bandra</h2>
          <button onClick={() => navigate("service")}>View catalogue</button>
        </div>
        <div className="horizontal-service-list">
          {customerServices.map((service) => (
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
            "The live view made the service feel completely transparent. Rahul was punctual and
            thorough."
          </p>
          <strong>Riya Shah · Bandra</strong>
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
}: {
  next: () => void;
  back: () => void;
  selected: string;
  onSelect: (id: string) => void;
}) {
  const [category, setCategory] = useState("Recommended");
  const [detail, setDetail] = useState<Service | null>(null);
  const activeService = customerServices.find((service) => service.id === selected) || customerServices[0];
  const visibleServices =
    category === "Recommended"
      ? customerServices
      : customerServices.filter((service) => service.category === category);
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
            <h3>What's included</h3>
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
            <h3>Related services</h3>
            <div className="related-row">
              {customerServices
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
            <strong>₹{detail.price}</strong>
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

      </div>
      <div className="sticky-summary">
        <div>
          <small>1 SERVICE</small>
          <strong>₹{activeService.price}</strong>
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
        <span className="map-label a">Bandra</span>
        <span className="map-label b">Turner Road</span>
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
            <button>Area: Dadar</button>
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
        <div className="tz-note">
          <Clock3 size={14} />
          All times shown in IST (UTC+5:30)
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
              {time} <small className="tz">IST</small>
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
              {time} <small className="tz">IST</small>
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
  const [countryCode, setCountryCode] = useState("+91");
  const [otpMethod, setOtpMethod] = useState<"sms" | "whatsapp" | "email">("sms");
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
            ? `We sent a 4-digit code via ${otpMethod === "sms" ? "SMS" : otpMethod === "whatsapp" ? "WhatsApp" : "Email"}.`
            : "Sign in to confirm your service and receive live updates."}
        </p>
      </div>
      {!otp ? (
        <>
          <label className="input-label">{otpMethod === "email" ? "Email address" : "Mobile number"}</label>
          {otpMethod === "email" ? (
            <div className="phone-input">
              <input value="user@example.com" readOnly placeholder="Enter email" />
            </div>
          ) : (
            <div className="phone-input">
              <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+971">+971</option>
                <option value="+65">+65</option>
                <option value="+61">+61</option>
                <option value="+81">+81</option>
                <option value="+49">+49</option>
                <option value="+33">+33</option>
                <option value="+86">+86</option>
              </select>
              <input value="98765 43210" readOnly />
            </div>
          )}
          <div className="otp-methods">
            {(["sms", "whatsapp", "email"] as const).map((m) => (
              <button key={m} className={cx(otpMethod === m && "active")} onClick={() => setOtpMethod(m)}>
                {m === "sms" ? "SMS" : m === "whatsapp" ? "WhatsApp" : "Email"}
              </button>
            ))}
          </div>
          <PrimaryButton onClick={() => setOtp(true)}>
            Send OTP <ArrowRight size={17} />
          </PrimaryButton>
          <p className="legal-copy">
            By continuing, you agree to Sparkle's Terms and Privacy Policy.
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
}: {
  next: () => void;
  back: () => void;
  vehicle: Vehicle;
  service: Service;
  address: (typeof addresses)[number];
  slot: string;
}) {
  const [couponState, setCouponState] = useState<"idle" | "invalid" | "applied">("idle");
  const [payment, setPayment] = useState("UPI");
  const [payState, setPayState] = useState<"ready" | "pending" | "failed">("ready");
  const [showOnsiteContact, setShowOnsiteContact] = useState(false);
  const [onsitePresent, setOnsitePresent] = useState(false);
  const subtotal = service.price;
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

        <button className={cx("onsite-toggle", showOnsiteContact && "open")} onClick={() => setShowOnsiteContact(!showOnsiteContact)}>
          <UserRound size={18} />
          <strong>On-site contact (optional)</strong>
          <ChevronDown size={16} />
        </button>
        {showOnsiteContact && (
          <div className="onsite-fields">
            <div className="onsite-present-toggle">
              <input type="checkbox" checked={onsitePresent} onChange={(e) => setOnsitePresent(e.target.checked)} />
              <span>I will be present during the service</span>
            </div>
            {onsitePresent ? (
              <div className="onsite-present-note">
                <CheckCircle2 size={14} /> Great! The mechanic will contact you directly.
              </div>
            ) : (
              <>
                <div>
                  <label>Contact name</label>
                  <input placeholder="e.g. Ravi (Watchman)" />
                </div>
                <div>
                  <label>Contact phone</label>
                  <input placeholder="+91 00000 00000" />
                </div>
                <div>
                  <label>Relationship</label>
                  <select defaultValue="">
                    <option value="" disabled>Select</option>
                    <option>Spouse</option>
                    <option>Family member</option>
                    <option>Watchman</option>
                    <option>Neighbour</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label>Key handover instructions</label>
                  <textarea placeholder="e.g. Keys with watchman at gate 3" />
                </div>
                <div>
                  <label>Building / parking access notes</label>
                  <textarea placeholder="e.g. Basement parking B2, slot 14" />
                </div>
              </>
            )}
          </div>
        )}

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
        <button
          className={cx("payment-option", payment === "Intl" && "active")}
          onClick={() => setPayment("Intl")}
        >
          <Globe size={20} />
          <span>
            <strong>International card</strong>
            <small>Visa, Mastercard, Amex · Converted to your currency</small>
          </span>
          <span className={payment === "Intl" ? "radio-selected" : "radio-empty"}>
            {payment === "Intl" && <Check size={12} />}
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
          {payment === "Intl" && (
            <div className="conversion-note">
              <Globe size={14} />
              <span>≈ <strong>${(total / 83.5).toFixed(2)} USD</strong> (indicative · 1 USD = ₹83.50)</span>
            </div>
          )}
        </div>
        <div className={cx("coupon-box", couponState)}>
          <Tag size={17} />
          <span>
            <strong>
              {couponState === "applied"
                ? "SPARKLE150 applied"
                : couponState === "invalid"
                  ? "That code isn't valid"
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
        <h1>You're all set.</h1>
        <p>We'll keep you updated as your professional is assigned.</p>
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
              Confirm Rahul's photo, badge <b>SPK-1842</b> and vehicle.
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
                : "We'll keep trying. Your professional can continue the approved checklist."}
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
  const [tab, setTab] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const activeStatuses: BookingStatus[] = ["confirmed", "mechanic-assigned", "mechanic-on-way", "mechanic-arrived", "inspection-in-progress", "estimate-awaiting-approval", "service-in-progress"];
  const bookings = demoBookings;
  const visible = tab === "All" ? bookings
    : tab === "Active" ? bookings.filter((b) => activeStatuses.includes(b.status))
    : tab === "Completed" ? bookings.filter((b) => b.status === "service-completed")
    : bookings.filter((b) => b.status === "cancelled");
  const detail = bookings.find((b) => b.id === selectedBooking);
  if (detail) {
    const isActive = activeStatuses.includes(detail.status);
    const initials = detail.workerName.split(" ").map((p) => p[0]).join("").slice(0, 2);
    return (
      <div className="mobile-screen">
        <MobileHeader
          title="Booking details"
          back={() => setSelectedBooking(null)}
          action={<button className="text-button">Help</button>}
        />
        <div className="booking-detail-scroll">
          <div className="booking-detail-hero">
            <span className={cx("status-pill", statusPillClass[detail.status])}>
              {statusLabel[detail.status]}
            </span>
            <small>{detail.id}</small>
            <h1>{detail.serviceName}</h1>
            <p>{detail.vehicleName} · {detail.vehicleReg}</p>
          </div>
          <div className="detail-block">
            <CalendarDays size={18} />
            <span>
              <strong>{detail.date} · {detail.slot}</strong>
              <p>Estimated duration: 60–90 minutes</p>
            </span>
          </div>
          <div className="detail-block">
            <MapPin size={18} />
            <span>
              <strong>{detail.addressLabel}</strong>
              <p>{detail.addressDetail}</p>
            </span>
          </div>
          <div className="worker-card">
            <div className="avatar">{initials}</div>
            <div>
              <strong>
                {detail.workerName} <BadgeCheck size={14} />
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
              <span>Service amount</span>
              <b>₹{detail.amount.toLocaleString("en-IN")}</b>
            </div>
            <div>
              <span>Payment status</span>
              <b>{detail.paymentStatus === "refunded" ? "Refunded" : detail.paymentStatus === "paid" ? `Paid via ${detail.paymentMethod}` : "Pending"}</b>
            </div>
          </div>
          {detail.status === "estimate-awaiting-approval" && detail.inspectionItems.length > 0 && (
            <div className="state-banner" style={{ marginTop: 8 }}>
              <FileSearch size={17} />
              <span>
                <strong>Inspection report ready</strong>
                <small>Review findings and approve the estimate</small>
              </span>
            </div>
          )}
          {detail.status === "service-completed" && detail.inspectionItems.length > 0 && (
            <div className="state-banner" style={{ marginTop: 8 }}>
              <FileSearch size={17} />
              <span>
                <strong>Inspection report available</strong>
                <small>View detailed findings and recommendations</small>
              </span>
            </div>
          )}
          <div className="detail-actions">
            {detail.status === "estimate-awaiting-approval" && (
              <PrimaryButton onClick={() => navigate("inspection")}>
                <FileSearch size={16} /> Review inspection report
              </PrimaryButton>
            )}
            {isActive && detail.status !== "estimate-awaiting-approval" && (
              <PrimaryButton
                onClick={() => navigate(detail.status === "service-in-progress" ? "live" : "tracking")}
              >
                Track service
              </PrimaryButton>
            )}
            {(detail.status === "confirmed" || detail.status === "mechanic-assigned") && (
              <>
                <button onClick={() => navigate("reschedule")}>
                  <CalendarDays size={16} /> Reschedule booking
                </button>
                <button className="danger" onClick={() => navigate("cancel")}>
                  <Ban size={16} /> Cancel booking
                </button>
              </>
            )}
            {detail.status === "service-completed" && (
              <>
                {detail.inspectionItems.length > 0 && (
                  <PrimaryButton onClick={() => navigate("inspection")}>
                    <FileSearch size={16} /> View inspection report
                  </PrimaryButton>
                )}
                <button>
                  <ReceiptText size={16} /> Download invoice
                </button>
              </>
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
        {["All", "Active", "Completed", "Cancelled"].map((item) => (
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
              <span className={cx("status-pill", statusPillClass[booking.status])}>
                {statusLabel[booking.status]}
              </span>
              <small>{booking.id}</small>
            </div>
            <h2>{booking.serviceName}</h2>
            <p>{booking.vehicleName} · {booking.vehicleReg}</p>
            <div className="booking-facts">
              <span>
                <CalendarDays size={15} /> {booking.date} · {booking.slot}
              </span>
              <strong>₹{booking.amount.toLocaleString("en-IN")}</strong>
            </div>
            <div className="booking-professional">
              <div className="avatar">
                {booking.workerName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <span>
                <strong>{booking.workerName}</strong>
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
    Addresses: ["Home · Bandra", "Work · Worli", "Family · Andheri"],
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
      <MobileHeader title="Profile" back={() => navigate("home")} action={<button className="text-button">Edit</button>} />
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
            <small>Bandra, Juhu, Andheri</small>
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

const statusLabel: Record<BookingStatus, string> = {
  confirmed: "Confirmed",
  "mechanic-assigned": "Mechanic Assigned",
  "mechanic-on-way": "En Route",
  "mechanic-arrived": "Arrived",
  "inspection-in-progress": "Inspecting",
  "estimate-awaiting-approval": "Estimate Pending",
  "service-in-progress": "In Progress",
  "service-completed": "Completed",
  cancelled: "Cancelled",
};

const statusPillClass: Record<BookingStatus, string> = {
  confirmed: "",
  "mechanic-assigned": "en-route",
  "mechanic-on-way": "en-route",
  "mechanic-arrived": "arrived",
  "inspection-in-progress": "in-service",
  "estimate-awaiting-approval": "en-route",
  "service-in-progress": "in-service",
  "service-completed": "arrived",
  cancelled: "",
};

function GarageScreen({ navigate }: { navigate: (route: CustomerRoute) => void }) {
  const [managing, setManaging] = useState(false);
  return (
    <div className="mobile-screen with-nav">
      <MobileHeader
        title="My garage"
        action={<button className="text-button" onClick={() => setManaging(!managing)}>Add</button>}
      />
      <div className="screen-body" style={{ paddingBottom: 72 }}>
        <div className="screen-heading">
          <h1>Your vehicles</h1>
          <p>Manage your registered vehicles for quick booking.</p>
        </div>
        {vehicles.map((vehicle) => (
          <button
            key={vehicle.id}
            className="select-card"
            onClick={() => navigate("vehicle")}
          >
            <div className="car-thumb">
              <CarFront size={27} />
            </div>
            <div>
              <strong>{vehicle.name}</strong>
              <span>{vehicle.registration} · {vehicle.fuel}</span>
              <small>{vehicle.category}{vehicle.id === "creta" ? " · Default" : ""}</small>
            </div>
            <ChevronRight size={17} />
          </button>
        ))}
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
      </div>
      <BottomNav active="garage" navigate={navigate} />
    </div>
  );
}

function InspectionScreen({ back, navigate }: { back: () => void; navigate: (route: CustomerRoute) => void }) {
  const [items, setItems] = useState<InspectionItem[]>(demoInspectionItems.map((item) => ({ ...item })));
  const updateApproval = (id: string, approval: "approved" | "rejected") => {
    setItems((prev) => prev.map((item) => item.id === id ? { ...item, approval } : item));
  };
  const approvedCost = items.filter((item) => item.approval === "approved").reduce((sum, item) => sum + item.cost, 0);
  const pendingCount = items.filter((item) => item.approval === "pending" && item.cost > 0).length;
  const statusColor: Record<string, string> = { good: "var(--green)", attention: "var(--amber)", urgent: "var(--red)" };
  const statusBg: Record<string, string> = { good: "var(--green-soft)", attention: "var(--amber-soft)", urgent: "var(--red-soft)" };
  return (
    <div className="mobile-screen">
      <MobileHeader title="Vehicle inspection" back={back} />
      <div className="screen-body" style={{ paddingBottom: 90 }}>
        <div className="screen-heading">
          <h1>Inspection report</h1>
          <p>Review each finding and approve or reject the recommended work.</p>
        </div>
        <div className="confidence-note" style={{ marginBottom: 12 }}>
          <FileSearch size={18} />
          <span>
            <strong>7 items inspected</strong>
            {pendingCount > 0 ? `${pendingCount} items need your decision` : "All items reviewed"}
          </span>
        </div>
        {items.map((item) => (
          <div key={item.id} className="inspection-item">
            <div className="inspection-item-header">
              <span
                className="inspection-badge"
                style={{ color: statusColor[item.status], background: statusBg[item.status] }}
              >
                {item.status === "good" ? <CheckCircle2 size={12} /> : item.status === "urgent" ? <AlertCircle size={12} /> : <CircleDot size={12} />}
                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
              </span>
              <strong>{item.name}</strong>
            </div>
            <p className="inspection-item-desc">{item.description}</p>
            {item.hasPhoto && (
              <span className="inspection-photo-tag">
                <ImageIcon size={11} /> Photo attached
              </span>
            )}
            {item.recommendation && item.cost > 0 && (
              <div className="inspection-recommendation">
                <span>{item.recommendation}</span>
                <b>₹{item.cost.toLocaleString("en-IN")}</b>
              </div>
            )}
            {item.cost > 0 && (
              <div className="inspection-actions">
                {item.approval === "approved" ? (
                  <button className="insp-action-btn approved" onClick={() => updateApproval(item.id, "pending" as "approved")}>
                    <ThumbsUp size={13} /> Approved
                  </button>
                ) : (
                  <button className="insp-action-btn approve" onClick={() => updateApproval(item.id, "approved")}>
                    <ThumbsUp size={13} /> Approve
                  </button>
                )}
                {item.approval === "rejected" ? (
                  <button className="insp-action-btn rejected" onClick={() => updateApproval(item.id, "pending" as "rejected")}>
                    <ThumbsDown size={13} /> Rejected
                  </button>
                ) : (
                  <button className="insp-action-btn reject" onClick={() => updateApproval(item.id, "rejected")}>
                    <ThumbsDown size={13} /> Skip
                  </button>
                )}
              </div>
            )}
            {item.cost === 0 && (
              <div className="inspection-ok-tag">
                <CheckCircle2 size={13} /> No action needed
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="pay-bar">
        <div>
          <small>APPROVED TOTAL</small>
          <strong>₹{approvedCost.toLocaleString("en-IN")}</strong>
        </div>
        <PrimaryButton onClick={() => navigate("tracking")}>
          Confirm & continue <ArrowRight size={16} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function RescheduleScreen({ back, navigate }: { back: () => void; navigate: (route: CustomerRoute) => void }) {
  const [selectedDate, setSelectedDate] = useState(2);
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
  const [reason, setReason] = useState("Schedule conflict");
  const dates = [
    { day: "Mon", date: 23 },
    { day: "Tue", date: 24 },
    { day: "Wed", date: 25 },
    { day: "Thu", date: 26 },
    { day: "Fri", date: 27 },
  ];
  const reasons = ["Schedule conflict", "Need different time", "Weather concerns", "Other"];
  return (
    <div className="mobile-screen">
      <MobileHeader title="Reschedule" back={back} />
      <div className="screen-body">
        <div className="screen-heading">
          <h1>Pick a new time</h1>
          <p>Choose a new date and time slot for your service.</p>
        </div>
        <div className="state-banner" style={{ marginBottom: 14 }}>
          <CalendarDays size={17} />
          <span>
            <strong>Current: 19 Jun · 10:00 AM</strong>
            <small>Standard Servicing · Hyundai Creta</small>
          </span>
        </div>
        <h3 className="slot-heading">Select new date</h3>
        <div className="date-row">
          {dates.map((d, i) => (
            <button key={d.date} className={cx(selectedDate === i && "active")} onClick={() => setSelectedDate(i)}>
              <small>{d.day}</small>
              <strong>{d.date}</strong>
              {selectedDate === i && <span />}
            </button>
          ))}
        </div>
        <h3 className="slot-heading">Select time slot</h3>
        <div className="slot-grid">
          {["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:30 PM"].map((slot) => (
            <button key={slot} className={cx(selectedSlot === slot && "active")} onClick={() => setSelectedSlot(slot)}>
              {slot}
            </button>
          ))}
        </div>
        <h3 className="slot-heading">Reason for rescheduling</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {reasons.map((r) => (
            <button key={r} className={cx("filter-chip", reason === r && "active")} onClick={() => setReason(r)}>
              {r}
            </button>
          ))}
        </div>
        <div className="assumption-note" style={{ marginTop: 14 }}>
          <AlertCircle size={15} />
          <div>
            <strong>Rescheduling policy</strong>
            Free rescheduling up to 2 hours before appointment. A ₹99 fee applies for late changes.
          </div>
        </div>
      </div>
      <div className="sticky-action">
        <PrimaryButton onClick={() => navigate("bookings")}>
          Confirm reschedule <ArrowRight size={16} />
        </PrimaryButton>
      </div>
    </div>
  );
}

function CancelScreen({ back, navigate }: { back: () => void; navigate: (route: CustomerRoute) => void }) {
  const [reason, setReason] = useState("");
  const reasons = ["Change of plans", "Found alternative", "Too expensive", "Scheduling conflict", "Other"];
  return (
    <div className="mobile-screen">
      <MobileHeader title="Cancel booking" back={back} />
      <div className="screen-body">
        <div className="screen-heading">
          <h1>Cancel this booking?</h1>
          <p>Let us know why so we can improve our service.</p>
        </div>
        <div className="state-banner" style={{ marginBottom: 14 }}>
          <Clipboard size={17} />
          <span>
            <strong>Standard Servicing</strong>
            <small>19 Jun · 10:00 AM · Hyundai Creta</small>
          </span>
        </div>
        <h3 className="slot-heading">Reason for cancellation</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
          {reasons.map((r) => (
            <button
              key={r}
              className={cx("cancel-reason-chip", reason === r && "active")}
              onClick={() => setReason(r)}
            >
              {reason === r ? <CheckCircle2 size={15} /> : <CircleDot size={15} />}
              {r}
            </button>
          ))}
        </div>
        <div className="assumption-note" style={{ marginTop: 14, color: "#7a4a30", background: "var(--red-soft)", borderColor: "#edcaca" }}>
          <AlertCircle size={15} />
          <div>
            <strong>Cancellation policy</strong>
            Free cancellation up to 4 hours before appointment. A ₹199 fee applies for late cancellations. Refund will be processed within 3–5 business days.
          </div>
        </div>
      </div>
      <div className="sticky-action">
        <button
          className="primary-button"
          style={{ background: "var(--red)", boxShadow: "0 2px 6px rgba(220,53,69,0.18)" }}
          disabled={!reason}
          onClick={() => navigate("bookings")}
        >
          <Ban size={16} /> Cancel booking
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState<CustomerRoute>("home");
  const [selectedVehicle, setSelectedVehicle] = useState("creta");
  const [selectedService, setSelectedService] = useState("standard-servicing");
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [selectedSlot, setSelectedSlot] = useState("10:00 AM");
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
        service={customerServices.find((item) => item.id === selectedService) || customerServices[0]}
        address={addresses.find((item) => item.id === selectedAddress) || addresses[0]}
        slot={selectedSlot}
      />
    ),
    confirmed: (
      <ConfirmedScreen
        next={next}
        vehicle={vehicles.find((item) => item.id === selectedVehicle) || vehicles[0]}
        service={customerServices.find((item) => item.id === selectedService) || customerServices[0]}
        address={addresses.find((item) => item.id === selectedAddress) || addresses[0]}
        slot={selectedSlot}
      />
    ),
    tracking: <TrackingScreen next={next} back={back} />,
    live: <LiveScreen next={next} back={back} />,
    complete: <CompleteScreen restart={() => setStep("home")} />,
    bookings: <BookingsScreen navigate={navigate} />,
    profile: <ProfileScreen navigate={navigate} />,
    garage: <GarageScreen navigate={navigate} />,
    inspection: <InspectionScreen back={back} navigate={navigate} />,
    reschedule: <RescheduleScreen back={() => navigate("bookings")} navigate={navigate} />,
    cancel: <CancelScreen back={() => navigate("bookings")} navigate={navigate} />,
  }[step];

  return (
    <div className="app-container">
      {screen}
    </div>
  );
}
