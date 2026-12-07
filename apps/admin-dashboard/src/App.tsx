import { useState, useMemo } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clipboard,
  Clock3,
  Edit3,
  Eye,
  Gauge,
  Headphones,
  History,
  ImageIcon,
  IndianRupee,
  MapPin,
  MessageSquareText,
  MoreHorizontal,
  Phone,
  Plus,
  Power,
  Radio,
  ReceiptText,
  Search,
  Settings,
  SlidersHorizontal,

  Star,
  Timer,
  TrendingUp,
  UserCheck,
  UserPlus,
  UserRound,
  UsersRound,
  Video,
  WalletCards,
  Wifi,
  WifiOff,
  X,
  Zap,
  Shield,
  Mic,
  MicOff,
  Lock,
  Save,
  Wrench,
} from "lucide-react";
import {
  services,
  demoBookings,
  demoWorkers,
  demoInspectionItems,
  type FullBooking,
  type WorkerRecord,
  type InspectionItem,
  type BookingStatus,
} from "@sparkle/shared-types";
import { Logo, PrimaryButton, cx } from "@sparkle/shared-ui";
import bodycamPov from "./assets/bodycam-pov.png";

const adminServices = services.filter(
  (s) => s.id === "standard-servicing" || s.id === "advance-servicing"
);

const statusLabel: Record<BookingStatus, string> = {
  confirmed: "Confirmed",
  "mechanic-assigned": "Assigned",
  "mechanic-on-way": "En route",
  "mechanic-arrived": "Arrived",
  "inspection-in-progress": "Inspecting",
  "estimate-awaiting-approval": "Estimate pending",
  "service-in-progress": "In service",
  "service-completed": "Completed",
  cancelled: "Cancelled",
};

const statusClass: Record<BookingStatus, string> = {
  confirmed: "confirmed",
  "mechanic-assigned": "assigned",
  "mechanic-on-way": "en-route",
  "mechanic-arrived": "arrived",
  "inspection-in-progress": "in-service",
  "estimate-awaiting-approval": "attention",
  "service-in-progress": "in-service",
  "service-completed": "arrived",
  cancelled: "attention",
};

const adminModuleData: Record<
  string,
  { metrics: string[][]; columns: string[]; rows: string[][] }
> = {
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
      ["TXN-892104", "SAT-240619", "Aarav Mehta", "UPI", "₹1,212", "₹620", "Captured", "19 Jun, 9:42"],
      ["TXN-892118", "SAT-240621", "Riya Shah", "Visa •4821", "₹1,412", "₹740", "Captured", "19 Jun, 9:58"],
      ["TXN-892126", "SAT-240624", "Karan Patel", "UPI", "₹1,648", "₹810", "Pending", "19 Jun, 10:04"],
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
    columns: ["Issue", "Booking", "Reported by", "Category", "Priority", "Date", "Owner", "Resolution"],
    rows: [
      ["ISS-2048", "SAT-240627", "System", "Camera disconnected", "High", "19 Jun, 10:18", "Neha Shah", "Investigating"],
      ["ISS-2044", "SAT-240614", "Customer", "Delayed booking", "Medium", "19 Jun, 9:55", "Amit Rao", "Customer notified"],
      ["ISS-2039", "SAT-240598", "Worker", "Vehicle damage noted", "High", "18 Jun, 16:22", "Neha Shah", "Evidence review"],
      ["ISS-2034", "SAT-240571", "Customer", "Payment failure", "Low", "18 Jun, 11:04", "Finance", "Resolved"],
    ],
  },
};

function Drawer({
  open,
  onClose,
  title,
  wide,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className={cx("drawer-panel", wide && "wide")} onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>{title}</h2>
          <button onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="drawer-body">{children}</div>
      </aside>
    </div>
  );
}

function FormField({
  label,
  value,
  options,
  onSelect,
}: {
  label: string;
  value: string;
  options?: string[];
  onSelect?: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="form-field">
      <label>{label}</label>
      {options ? (
        <div className="select-wrap">
          <button className="select-button" onClick={() => setOpen(!open)}>
            <span>{value || "Select..."}</span>
            <ChevronDown size={14} />
          </button>
          {open && (
            <div className="select-dropdown">
              {options.map((opt) => (
                <button
                  key={opt}
                  className={cx(opt === value && "active")}
                  onClick={() => {
                    onSelect?.(opt);
                    setOpen(false);
                  }}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="input-display">{value}</div>
      )}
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

function BookingDetailDrawer({
  booking,
  onClose,
  onStatusChange,
  onCancel,
}: {
  booking: FullBooking;
  onClose: () => void;
  onStatusChange: (id: string, status: BookingStatus) => void;
  onCancel: (id: string) => void;
}) {
  const [assignWorker, setAssignWorker] = useState(false);
  const [reschedule, setReschedule] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [newStatus, setNewStatus] = useState<BookingStatus | "">("");
  const availableWorkers = demoWorkers.filter((w) => w.availability === "available");
  const allStatuses: BookingStatus[] = [
    "confirmed",
    "mechanic-assigned",
    "mechanic-on-way",
    "mechanic-arrived",
    "inspection-in-progress",
    "estimate-awaiting-approval",
    "service-in-progress",
    "service-completed",
  ];

  return (
    <Drawer open title={`Booking ${booking.id}`} onClose={onClose} wide>
      <div className="detail-section">
        <span className={cx("status-pill", statusClass[booking.status])}>
          {statusLabel[booking.status]}
        </span>
        <div className="detail-grid">
          <div className="detail-item">
            <label>Customer</label>
            <strong>{booking.customerName}</strong>
            <small>{booking.customerPhone}</small>
          </div>
          <div className="detail-item">
            <label>Vehicle</label>
            <strong>{booking.vehicleName}</strong>
            <small>{booking.vehicleReg} · {booking.vehicleCategory}</small>
          </div>
          <div className="detail-item">
            <label>Service</label>
            <strong>{booking.serviceName}</strong>
            <small>{booking.serviceCategory}</small>
          </div>
          <div className="detail-item">
            <label>Schedule</label>
            <strong>{booking.date} · {booking.slot}</strong>
            <small>Created {booking.createdAt}</small>
          </div>
          <div className="detail-item">
            <label>Address</label>
            <strong>{booking.addressLabel}</strong>
            <small>{booking.addressDetail}</small>
          </div>
          <div className="detail-item">
            <label>Worker</label>
            <strong>{booking.workerName || "Unassigned"}</strong>
            <small>{booking.workerId || "—"}</small>
          </div>
          <div className="detail-item">
            <label>Amount</label>
            <strong>₹{booking.amount.toLocaleString()}</strong>
            <small>{booking.paymentStatus} · {booking.paymentMethod}</small>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h3>Status timeline</h3>
        <div className="status-timeline">
          {allStatuses.map((s) => {
            const idx = allStatuses.indexOf(s);
            const currentIdx = allStatuses.indexOf(booking.status);
            const done = idx <= currentIdx && booking.status !== "cancelled";
            const current = s === booking.status;
            return (
              <div key={s} className={cx("timeline-step", done && "done", current && "current")}>
                <span>{done ? <Check size={10} /> : idx + 1}</span>
                <small>{statusLabel[s]}</small>
              </div>
            );
          })}
        </div>
      </div>

      {booking.inspectionItems.length > 0 && (
        <div className="detail-section">
          <h3>Inspection findings ({booking.inspectionItems.length})</h3>
          {booking.inspectionItems.map((item) => (
            <div key={item.id} className="inspection-mini-card">
              <span className={cx("insp-dot", item.status)} />
              <div>
                <strong>{item.name}</strong>
                <small>{item.description}</small>
              </div>
              <span className={cx("approval-pill", item.approval)}>
                {item.approval}
              </span>
              {item.cost > 0 && <b>₹{item.cost}</b>}
            </div>
          ))}
        </div>
      )}

      <div className="detail-section">
        <h3>Actions</h3>
        <div className="drawer-actions">
          <button className="action-btn" onClick={() => setAssignWorker(!assignWorker)}>
            <UserCheck size={14} /> {booking.workerName === "Unassigned" ? "Assign" : "Reassign"} worker
          </button>
          <button className="action-btn" onClick={() => setReschedule(!reschedule)}>
            <Calendar size={14} /> Reschedule
          </button>
          <button className="action-btn" onClick={() => setNewStatus(newStatus ? "" : booking.status)}>
            <Edit3 size={14} /> Update status
          </button>
          {booking.status !== "cancelled" && booking.status !== "service-completed" && (
            <button className="action-btn danger" onClick={() => setConfirmCancel(!confirmCancel)}>
              <X size={14} /> Cancel booking
            </button>
          )}
        </div>

        {assignWorker && (
          <div className="inline-action-panel">
            <strong>Available workers</strong>
            {availableWorkers.length === 0 && <p className="empty-note">No workers currently available.</p>}
            {availableWorkers.map((w) => (
              <button key={w.id} className="worker-assign-row" onClick={() => setAssignWorker(false)}>
                <div className="avatar" style={{ width: 28, height: 28, fontSize: 8 }}>
                  {w.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <span>
                  <strong>{w.name}</strong>
                  <small>{w.serviceArea} · {w.rating} ★ · {w.totalJobs} jobs</small>
                </span>
                <ChevronRight size={14} />
              </button>
            ))}
          </div>
        )}

        {reschedule && (
          <div className="inline-action-panel">
            <strong>Reschedule booking</strong>
            <div className="reschedule-slots">
              {["Thu 19 Jun", "Fri 20 Jun", "Sat 21 Jun", "Sun 22 Jun"].map((d) => (
                <button key={d} className="slot-chip">{d}</button>
              ))}
            </div>
            <div className="reschedule-slots">
              {["9:00 AM", "10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM"].map((t) => (
                <button key={t} className="slot-chip">{t}</button>
              ))}
            </div>
            <PrimaryButton onClick={() => setReschedule(false)}>Confirm reschedule</PrimaryButton>
          </div>
        )}

        {newStatus && (
          <div className="inline-action-panel">
            <strong>Update status</strong>
            <div className="status-options">
              {allStatuses.map((s) => (
                <button
                  key={s}
                  className={cx("status-option", s === newStatus && "active")}
                  onClick={() => setNewStatus(s)}
                >
                  {statusLabel[s]}
                </button>
              ))}
            </div>
            <PrimaryButton onClick={() => { onStatusChange(booking.id, newStatus as BookingStatus); setNewStatus(""); }}>
              Save status
            </PrimaryButton>
          </div>
        )}

        {confirmCancel && (
          <div className="inline-action-panel danger-panel">
            <strong>Cancel this booking?</strong>
            <p>This will notify the customer and release the worker assignment. This action is recorded.</p>
            <div className="cancel-actions">
              <button onClick={() => setConfirmCancel(false)}>Keep booking</button>
              <button className="danger" onClick={() => { onCancel(booking.id); setConfirmCancel(false); }}>
                Confirm cancellation
              </button>
            </div>
          </div>
        )}
      </div>
    </Drawer>
  );
}

function CreateBookingDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [customer, setCustomer] = useState("Arjun Khanna");
  const [vehicle, setVehicle] = useState("Hyundai Creta");
  const [service, setService] = useState("Standard Servicing");
  const [worker, setWorker] = useState("");
  const [date, setDate] = useState("Thu 19 Jun");
  const [slot, setSlot] = useState("2:00 PM");

  return (
    <Drawer open={open} title="Create booking" onClose={onClose}>
      <FormField
        label="Customer"
        value={customer}
        options={["Arjun Khanna", "Riya Shah", "Karan Patel", "Ananya Desai", "Nikhil Jain"]}
        onSelect={setCustomer}
      />
      <FormField
        label="Vehicle"
        value={vehicle}
        options={["Hyundai Creta", "Honda City", "Tata Nexon", "Maruti Suzuki Baleno", "Kia Seltos"]}
        onSelect={setVehicle}
      />
      <FormField
        label="Service"
        value={service}
        options={adminServices.map((s) => s.name)}
        onSelect={setService}
      />
      <FormField
        label="Date"
        value={date}
        options={["Thu 19 Jun", "Fri 20 Jun", "Sat 21 Jun", "Sun 22 Jun", "Mon 23 Jun"]}
        onSelect={setDate}
      />
      <FormField
        label="Time slot"
        value={slot}
        options={["9:00 AM", "10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"]}
        onSelect={setSlot}
      />
      <FormField
        label="Assign worker (optional)"
        value={worker || "Auto-assign"}
        options={["Auto-assign", ...demoWorkers.filter((w) => w.active).map((w) => w.name)]}
        onSelect={setWorker}
      />
      <div className="drawer-footer">
        <PrimaryButton onClick={onClose}>
          <Plus size={14} /> Create booking
        </PrimaryButton>
      </div>
    </Drawer>
  );
}

function BookingsModule({
  bookings,
  onSelectBooking,
}: {
  bookings: FullBooking[];
  onSelectBooking: (b: FullBooking) => void;
}) {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const active = bookings.filter((b) => b.status !== "cancelled" && b.status !== "service-completed");
  const awaiting = bookings.filter((b) => (b.workerName === "Unassigned" || b.workerName === "Not assigned") && b.status !== "cancelled");
  const upcoming = bookings.filter((b) => b.status === "confirmed" || b.status === "mechanic-assigned");
  const completed = bookings.filter((b) => b.status === "service-completed");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  const filtered = useMemo(() => {
    let result = filter === "All" ? bookings
      : filter === "Active" ? active
      : filter === "Awaiting worker" ? awaiting
      : filter === "Upcoming" ? upcoming
      : filter === "Completed" ? completed
      : filter === "Cancelled" ? cancelled
      : bookings;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((b) =>
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.vehicleName.toLowerCase().includes(q) ||
        b.workerName.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q)
      );
    }
    return result;
  }, [bookings, filter, searchQuery, active, awaiting, upcoming, completed, cancelled]);

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {[
          ["Total bookings", String(bookings.length), `${active.length} active`, TrendingUp],
          ["Active now", String(active.length), `${bookings.filter((b) => b.status === "service-in-progress").length} in service`, Radio],
          ["Awaiting worker", String(awaiting.length), "Assignment needed", AlertCircle],
          ["Cancelled", String(cancelled.length), `${((cancelled.length / bookings.length) * 100).toFixed(1)}% rate`, X],
        ].map(([label, value, sub, Icon], index) => {
          const MIcon = Icon as typeof TrendingUp;
          return (
            <div className={cx("metric-card", index === 2 && awaiting.length > 0 && "warning")} key={String(label)}>
              <span><MIcon size={19} /></span>
              <small>{String(label)}</small>
              <h2>{String(value)}</h2>
              <p>{String(sub)}</p>
            </div>
          );
        })}
      </div>
      <div className="panel data-module-panel">
        <div className="module-heading">
          <div>
            <h2>Bookings directory</h2>
            <p>Manage all bookings. Click a row for full details and actions.</p>
          </div>
          <div className="module-tools">
            {showSearch ? (
              <div className="inline-search">
                <Search size={13} />
                <input
                  autoFocus
                  placeholder="Search by ID, customer, vehicle…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button onClick={() => { setShowSearch(false); setSearchQuery(""); }}><X size={13} /></button>
              </div>
            ) : (
              <button onClick={() => setShowSearch(true)}><Search size={15} /> Search</button>
            )}
            {["All", "Active", "Awaiting worker", "Upcoming", "Completed", "Cancelled"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="admin-table-scroll">
          <table>
            <thead>
              <tr>
                <th>Booking</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Service</th>
                <th>Schedule</th>
                <th>Worker</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} onClick={() => onSelectBooking(b)}>
                  <td><strong>{b.id}</strong></td>
                  <td><strong>{b.customerName}</strong></td>
                  <td>
                    <strong>{b.vehicleName}</strong>
                    <small style={{ display: "block", marginTop: 1, color: "var(--muted)", fontSize: "6px" }}>{b.vehicleReg}</small>
                  </td>
                  <td><strong>{b.serviceName}</strong></td>
                  <td>
                    <strong>{b.date}</strong>
                    <small style={{ display: "block", marginTop: 1, color: "var(--muted)", fontSize: "6px" }}>{b.slot}</small>
                  </td>
                  <td>
                    <span className="table-worker">
                      <i>{b.workerName.split(" ").map((p) => p[0]).join("").slice(0, 2)}</i>
                      <strong>{b.workerName}</strong>
                    </span>
                  </td>
                  <td><strong>₹{b.amount.toLocaleString()}</strong></td>
                  <td>
                    <span className={cx("status-pill", b.paymentStatus === "paid" ? "arrived" : b.paymentStatus === "refunded" ? "attention" : "en-route")}>
                      {b.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <span className={cx("status-pill", statusClass[b.status])}>
                      {statusLabel[b.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="admin-empty">
            <Search size={24} />
            <strong>No matching bookings</strong>
            <p>{searchQuery ? "Try a different search term." : "Try another filter."}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function WorkerDetailDrawer({
  worker,
  onClose,
}: {
  worker: WorkerRecord;
  onClose: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const workerBookings = demoBookings.filter((b) => b.workerId === worker.workerId);
  return (
    <Drawer open title={`Worker · ${worker.name}`} onClose={onClose} wide>
      <div className="detail-section">
        <div className="worker-profile-header">
          <div className="avatar" style={{ width: 48, height: 48, fontSize: 14 }}>
            {worker.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <h2>{worker.name}</h2>
            <p>{worker.workerId} · {worker.serviceArea}</p>
            <span className={cx("status-pill", worker.active ? "arrived" : "attention")}>
              {worker.active ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
        <div className="worker-stat-row">
          <div><strong>{worker.totalJobs}</strong><small>Jobs</small></div>
          <div><strong>{worker.rating}</strong><small>Rating</small></div>
          <div><strong>{worker.earnings}</strong><small>Earnings</small></div>
        </div>
      </div>

      <div className="detail-section">
        <div className="detail-section-head">
          <h3>Details</h3>
          <button className="action-btn small" onClick={() => setEditing(!editing)}>
            <Edit3 size={12} /> {editing ? "Done" : "Edit"}
          </button>
        </div>
        <div className="detail-grid">
          <div className="detail-item">
            <label>Phone</label>
            <strong>{worker.phone}</strong>
          </div>
          <div className="detail-item">
            <label>Email</label>
            <strong>{worker.email}</strong>
          </div>
          <div className="detail-item">
            <label>Service area</label>
            <strong>{worker.serviceArea}</strong>
          </div>
          <div className="detail-item">
            <label>Skills</label>
            <strong>{worker.skills.join(", ")}</strong>
          </div>
          <div className="detail-item">
            <label>Joined</label>
            <strong>{worker.joinedDate}</strong>
          </div>
          <div className="detail-item">
            <label>Verified</label>
            <strong>{worker.verified ? "Yes" : "No"}</strong>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <h3>Job history ({workerBookings.length})</h3>
        {workerBookings.length === 0 && <p className="empty-note">No bookings assigned to this worker.</p>}
        {workerBookings.map((b) => (
          <div key={b.id} className="mini-booking-row">
            <strong>{b.id}</strong>
            <span>{b.serviceName} · {b.vehicleName}</span>
            <small>{b.date}</small>
            <span className={cx("status-pill", statusClass[b.status])}>{statusLabel[b.status]}</span>
          </div>
        ))}
      </div>

      <div className="detail-section">
        <h3>Actions</h3>
        <div className="drawer-actions">
          <button className="action-btn">
            <Phone size={14} /> Contact worker
          </button>
          <button className="action-btn">
            <ReceiptText size={14} /> Assign job
          </button>
          <button className={cx("action-btn", worker.active ? "danger" : "")}>
            <Power size={14} /> {worker.active ? "Deactivate" : "Activate"} worker
          </button>
        </div>
      </div>
    </Drawer>
  );
}

function AddWorkerDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Drawer open={open} title="Add worker" onClose={onClose}>
      <FormField label="Full name" value="" />
      <FormField label="Phone" value="" />
      <FormField label="Email" value="" />
      <FormField
        label="Service area"
        value="Select..."
        options={["Bandra", "Andheri", "Juhu", "Worli", "Dadar", "Parel"]}
      />
      <FormField
        label="Skills"
        value="Select..."
        options={["Standard Servicing", "Advance Servicing", "Inspection", "Detailing", "AC Service", "Battery Replacement"]}
      />
      <div className="drawer-footer">
        <PrimaryButton onClick={onClose}>
          <UserPlus size={14} /> Add worker
        </PrimaryButton>
      </div>
    </Drawer>
  );
}

function WorkersModule({
  workers,
  onSelectWorker,
  onAddWorker,
}: {
  workers: WorkerRecord[];
  onSelectWorker: (w: WorkerRecord) => void;
  onAddWorker: () => void;
}) {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const online = workers.filter((w) => w.availability !== "offline" && w.active);
  const available = workers.filter((w) => w.availability === "available");

  const rows = useMemo(() => {
    let result = filter === "All" ? workers
      : filter === "Active" ? workers.filter((w) => w.active)
      : filter === "Available" ? available
      : filter === "On job" ? workers.filter((w) => w.availability === "on-job")
      : filter === "Offline" ? workers.filter((w) => w.availability === "offline" || !w.active)
      : workers;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((w) =>
        w.name.toLowerCase().includes(q) ||
        w.workerId.toLowerCase().includes(q) ||
        w.serviceArea.toLowerCase().includes(q) ||
        w.skills.some((s) => s.toLowerCase().includes(q))
      );
    }
    return result;
  }, [workers, filter, searchQuery, available]);

  const cameraStatus = (w: WorkerRecord) => {
    if (w.availability === "offline" || !w.active) return { label: "Offline", cls: "" };
    if (w.availability === "on-job") {
      if (w.workerId === "SPK-1684") return { label: "Reconnecting", cls: "warning" };
      return { label: "Connected", cls: "live" };
    }
    return { label: "Standby", cls: "" };
  };

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {[
          ["Verified workers", String(workers.length), `${workers.filter((w) => w.verified).length} verified`, UsersRound],
          ["Online", String(online.length), `${available.length} available`, UserCheck],
          ["Avg. rating", (workers.reduce((s, w) => s + w.rating, 0) / workers.length).toFixed(1), `Across ${workers.reduce((s, w) => s + w.totalJobs, 0).toLocaleString()} jobs`, Star],
          ["Payout due", "₹1.84L", "Monday cycle", WalletCards],
        ].map(([label, value, sub, Icon], index) => {
          const MIcon = Icon as typeof UsersRound;
          return (
            <div className={cx("metric-card")} key={String(label)}>
              <span><MIcon size={19} /></span>
              <small>{String(label)}</small>
              <h2>{String(value)}</h2>
              <p>{String(sub)}</p>
            </div>
          );
        })}
      </div>
      <div className="panel data-module-panel">
        <div className="module-heading">
          <div>
            <h2>Workers directory</h2>
            <p>Manage workers. Click a row for full profile and actions.</p>
          </div>
          <div className="module-tools">
            <button onClick={onAddWorker}><Plus size={14} /> Add worker</button>
            {showSearch ? (
              <div className="inline-search">
                <Search size={13} />
                <input
                  autoFocus
                  placeholder="Search by name, ID, area…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button onClick={() => { setShowSearch(false); setSearchQuery(""); }}><X size={13} /></button>
              </div>
            ) : (
              <button onClick={() => setShowSearch(true)}><Search size={15} /> Search</button>
            )}
            {["All", "Active", "Available", "On job", "Offline"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="admin-table-scroll">
          <table>
            <thead>
              <tr>
                <th>Worker</th>
                <th>Worker ID</th>
                <th>Contact</th>
                <th>Service area</th>
                <th>Skills</th>
                <th>Availability</th>
                <th>Camera</th>
                <th>Jobs</th>
                <th>Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((w) => {
                const cam = cameraStatus(w);
                return (
                  <tr key={w.id} onClick={() => onSelectWorker(w)}>
                    <td>
                      <span className="table-worker">
                        <i>{w.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}</i>
                        <strong>{w.name}</strong>
                      </span>
                    </td>
                    <td><strong>{w.workerId}</strong></td>
                    <td><strong>{w.phone}</strong></td>
                    <td><strong>{w.serviceArea}</strong></td>
                    <td><strong style={{ fontSize: "7px" }}>{w.skills.slice(0, 2).join(", ")}</strong></td>
                    <td>
                      <span className={cx("status-pill", w.availability === "available" ? "arrived" : w.availability === "on-job" ? "in-service" : "attention")}>
                        {w.availability === "on-job" ? "Working" : w.availability === "available" ? "Available" : "Offline"}
                      </span>
                    </td>
                    <td>
                      <span className={cx("camera-status", cam.cls)}>
                        <Camera size={12} /> {cam.label}
                      </span>
                    </td>
                    <td><strong>{w.totalJobs}</strong></td>
                    <td><strong>{w.rating} ★</strong></td>
                    <td>
                      <span className={cx("status-pill", w.active ? "arrived" : "attention")}>
                        {w.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <div className="admin-empty">
            <Search size={24} />
            <strong>No matching workers</strong>
            <p>{searchQuery ? "Try a different search term." : "Try another filter."}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function InspectionsModule() {
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [filter, setFilter] = useState("All");
  const withInspections = demoBookings.filter((b) => b.inspectionItems.length > 0);
  const allItems = withInspections.flatMap((b) => b.inspectionItems);
  const pending = allItems.filter((i) => i.approval === "pending").length;
  const approved = allItems.filter((i) => i.approval === "approved").length;
  const rejected = allItems.filter((i) => i.approval === "rejected").length;

  const filteredBookings = useMemo(() => {
    if (filter === "All") return withInspections;
    if (filter === "Pending") return withInspections.filter((b) => b.inspectionItems.some((i) => i.approval === "pending"));
    if (filter === "Approved") return withInspections.filter((b) => b.inspectionItems.every((i) => i.approval === "approved"));
    if (filter === "Rejected") return withInspections.filter((b) => b.inspectionItems.some((i) => i.approval === "rejected"));
    return withInspections;
  }, [withInspections, filter]);

  const detail = withInspections.find((b) => b.id === selectedBooking);

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {[
          ["Reports", String(withInspections.length), `${allItems.length} total items`, Clipboard],
          ["Pending approval", String(pending), "Awaiting customer", Clock3],
          ["Approved", String(approved), `₹${allItems.filter((i) => i.approval === "approved").reduce((s, i) => s + i.cost, 0).toLocaleString()} approved`, CheckCircle2],
          ["Rejected", String(rejected), "Customer declined", X],
        ].map(([label, value, sub, Icon], index) => {
          const MIcon = Icon as typeof Clipboard;
          return (
            <div className={cx("metric-card", index === 1 && pending > 0 && "warning")} key={String(label)}>
              <span><MIcon size={19} /></span>
              <small>{String(label)}</small>
              <h2>{String(value)}</h2>
              <p>{String(sub)}</p>
            </div>
          );
        })}
      </div>

      <div className="panel data-module-panel">
        <div className="module-heading">
          <div>
            <h2>Inspection reports</h2>
            <p>Post-service inspections. Customer approval decisions are final.</p>
          </div>
          <div className="module-tools">
            {["All", "Pending", "Approved", "Rejected"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="admin-table-scroll">
          <table>
            <thead>
              <tr>
                <th>Booking</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Worker</th>
                <th>Service</th>
                <th>Items</th>
                <th>Approved</th>
                <th>Rejected</th>
                <th>Pending</th>
                <th>Total estimate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((b) => {
                const items = b.inspectionItems;
                const ap = items.filter((i) => i.approval === "approved");
                const rj = items.filter((i) => i.approval === "rejected");
                const pd = items.filter((i) => i.approval === "pending");
                const total = items.reduce((s, i) => s + i.cost, 0);
                return (
                  <tr
                    key={b.id}
                    onClick={() => setSelectedBooking(b.id)}
                    className={cx(selectedBooking === b.id && "selected")}
                  >
                    <td><strong>{b.id}</strong></td>
                    <td><strong>{b.customerName}</strong></td>
                    <td>
                      <strong>{b.vehicleName}</strong>
                      <small style={{ display: "block", marginTop: 1, color: "var(--muted)", fontSize: "6px" }}>{b.vehicleReg}</small>
                    </td>
                    <td>
                      <span className="table-worker">
                        <i>{b.workerName.split(" ").map((n) => n[0]).join("").slice(0, 2)}</i>
                        <strong>{b.workerName}</strong>
                      </span>
                    </td>
                    <td><strong>{b.serviceName}</strong></td>
                    <td><strong>{items.length}</strong></td>
                    <td><strong className="text-green">{ap.length}</strong></td>
                    <td><strong className="text-red">{rj.length}</strong></td>
                    <td><strong className="text-amber">{pd.length}</strong></td>
                    <td><strong>₹{total.toLocaleString()}</strong></td>
                    <td>
                      <span className={cx("status-pill", pd.length > 0 ? "en-route" : "arrived")}>
                        {pd.length > 0 ? "Pending review" : "Reviewed"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredBookings.length === 0 && (
          <div className="admin-empty">
            <Clipboard size={24} />
            <strong>No matching inspections</strong>
            <p>Try another filter.</p>
          </div>
        )}
      </div>

      <Drawer open={detail !== undefined} title={`Inspection · ${detail?.id || ""}`} onClose={() => setSelectedBooking(null)} wide>
        {detail && (
          <>
            <div className="detail-section">
              <div className="detail-grid">
                <div className="detail-item">
                  <label>Customer</label>
                  <strong>{detail.customerName}</strong>
                </div>
                <div className="detail-item">
                  <label>Vehicle</label>
                  <strong>{detail.vehicleName} · {detail.vehicleReg}</strong>
                </div>
                <div className="detail-item">
                  <label>Worker</label>
                  <strong>{detail.workerName}</strong>
                </div>
                <div className="detail-item">
                  <label>Service</label>
                  <strong>{detail.serviceName}</strong>
                </div>
              </div>
            </div>
            <div className="detail-section">
              <h3>Inspection items ({detail.inspectionItems.length})</h3>
              {detail.inspectionItems.map((item) => (
                <div key={item.id} className="inspection-detail-card">
                  <div className="insp-card-header">
                    <span className={cx("insp-severity", item.status)}>
                      {item.status.toUpperCase()}
                    </span>
                    <span className={cx("approval-pill", item.approval)}>
                      {item.approval}
                    </span>
                  </div>
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                  <div className="insp-card-meta">
                    <span><strong>Recommendation:</strong> {item.recommendation}</span>
                    {item.hasPhoto && (
                      <span className="photo-indicator">
                        <ImageIcon size={12} /> Photo attached
                      </span>
                    )}
                  </div>
                  {item.cost > 0 && (
                    <div className="insp-cost">
                      <span>Estimated cost</span>
                      <strong>₹{item.cost.toLocaleString()}</strong>
                    </div>
                  )}
                </div>
              ))}
              <div className="insp-summary-bar">
                <div>
                  <small>Total estimate</small>
                  <strong>₹{detail.inspectionItems.reduce((s, i) => s + i.cost, 0).toLocaleString()}</strong>
                </div>
                <div>
                  <small>Approved</small>
                  <strong className="text-green">
                    ₹{detail.inspectionItems.filter((i) => i.approval === "approved").reduce((s, i) => s + i.cost, 0).toLocaleString()}
                  </strong>
                </div>
              </div>
            </div>
            <div className="admin-notice">
              <AlertCircle size={15} />
              <span>Admin access is view-only. Customer approval decisions are final unless explicitly overridden with recorded authorisation.</span>
            </div>
          </>
        )}
      </Drawer>
    </div>
  );
}

function CustomersModule() {
  const [filter, setFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const customerRows = [
    ["Aarav Mehta", "+91 98765 43210", "12 Jan 2024", "8", "₹12,640", "Standard Servicing", "Active"],
    ["Riya Shah", "+91 98203 11842", "8 Mar 2024", "12", "₹18,920", "Advance Servicing", "Active"],
    ["Karan Patel", "+91 97691 40218", "19 Aug 2024", "5", "₹8,240", "Standard Servicing", "Active"],
    ["Ananya Desai", "+91 99870 31761", "2 Feb 2025", "3", "₹7,499", "Advance Servicing", "New"],
    ["Nikhil Jain", "+91 90042 71882", "22 Apr 2024", "1", "₹2,999", "Standard Servicing", "Inactive"],
  ];
  const rows = useMemo(() => {
    let result = filter === "All" ? customerRows : customerRows.filter((r) => r[6] === filter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((r) => r[0].toLowerCase().includes(q) || r[1].includes(q));
    }
    return result;
  }, [filter, searchQuery]);
  const detail = customerRows.find((r) => r[0] === selectedCustomer);
  const customerBookings = detail ? demoBookings.filter((b) => b.customerName === detail[0] || (detail[0] === "Aarav Mehta" && b.customerName === "Arjun Khanna")) : [];

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {[
          ["Total customers", "2,840", "+186 this month"],
          ["Repeat rate", "64%", "+7% vs May"],
          ["Avg. spend", "₹1,486", "Per booking"],
          ["At-risk", "18", "Needs outreach"],
        ].map(([label, value, sub], index) => (
          <div className={cx("metric-card", index === 3 && "warning")} key={label}>
            <span>
              {index === 0 ? <TrendingUp size={19} /> : index === 1 ? <UserCheck size={19} /> : index === 2 ? <IndianRupee size={19} /> : <AlertCircle size={19} />}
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
            <h2>Customer directory</h2>
            <p>Click a customer for full profile, vehicles, and booking history.</p>
          </div>
          <div className="module-tools">
            {showSearch ? (
              <div className="inline-search">
                <Search size={14} />
                <input
                  autoFocus
                  placeholder="Search by name or phone…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button onClick={() => { setShowSearch(false); setSearchQuery(""); }}>
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowSearch(true)}><Search size={15} /> Search</button>
            )}
            {["All", "Active", "New", "Inactive"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="admin-table-scroll">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Joined</th>
                <th>Bookings</th>
                <th>Total spend</th>
                <th>Favourite service</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[0]} onClick={() => setSelectedCustomer(row[0])} className={cx(selectedCustomer === row[0] && "selected")}>
                  {row.map((cell, i) => (
                    <td key={i}>
                      {i === 0 ? (
                        <span className="table-worker">
                          <i>{cell.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}</i>
                          <strong>{cell}</strong>
                        </span>
                      ) : i === 6 ? (
                        <span className={cx("status-pill", cell === "Active" ? "arrived" : cell === "New" ? "in-service" : "attention")}>
                          {cell}
                        </span>
                      ) : (
                        <strong>{cell}</strong>
                      )}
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
            <strong>No customers found</strong>
            <p>Try adjusting your search or filter.</p>
          </div>
        )}
      </div>

      <Drawer open={detail !== undefined} title={`Customer · ${detail?.[0] || ""}`} onClose={() => setSelectedCustomer(null)} wide>
        {detail && (
          <>
            <div className="detail-section">
              <div className="worker-profile-header">
                <div className="avatar" style={{ width: 48, height: 48, fontSize: 14 }}>
                  {detail[0].split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <h2>{detail[0]}</h2>
                  <p>{detail[1]}</p>
                  <small>Member since {detail[2]}</small>
                </div>
              </div>
              <div className="worker-stat-row">
                <div><strong>{detail[3]}</strong><small>Bookings</small></div>
                <div><strong>{detail[4]}</strong><small>Spent</small></div>
                <div><strong>{detail[5]}</strong><small>Favourite</small></div>
              </div>
            </div>
            <div className="detail-section">
              <h3>Saved vehicles</h3>
              {["Hyundai Creta · MH 02 FP 4871 · SUV", "Maruti Suzuki Baleno · MH 04 KA 2190 · Hatchback"].map((v) => (
                <div key={v} className="mini-booking-row">
                  <strong>{v.split(" · ")[0]}</strong>
                  <span>{v.split(" · ").slice(1).join(" · ")}</span>
                </div>
              ))}
            </div>
            <div className="detail-section">
              <h3>Booking history ({customerBookings.length})</h3>
              {customerBookings.map((b) => (
                <div key={b.id} className="mini-booking-row">
                  <strong>{b.id}</strong>
                  <span>{b.serviceName} · {b.vehicleName}</span>
                  <small>{b.date} · {b.slot}</small>
                  <span className={cx("status-pill", statusClass[b.status])}>{statusLabel[b.status]}</span>
                </div>
              ))}
            </div>
            <div className="detail-section">
              <h3>Actions</h3>
              <div className="drawer-actions">
                <button className="action-btn"><Phone size={14} /> Contact customer</button>
                <button className="action-btn"><Eye size={14} /> View full profile</button>
              </div>
            </div>
          </>
        )}
      </Drawer>
    </div>
  );
}

function LiveMonitoringModule() {
  const [filter, setFilter] = useState("All");
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const sessions = [
    { id: "SAT-240619", worker: "Rahul More", customer: "Arjun Khanna", vehicle: "Hyundai Creta", reg: "MH 02 FP 4871", service: "Standard Servicing", startTime: "9:18 AM", time: "42:18", signal: "Strong · 5G", connected: true, progress: 62, inspection: false },
    { id: "SAT-240621", worker: "Sanjay Patil", customer: "Riya Shah", vehicle: "Honda City", reg: "MH 43 BN 6082", service: "Advance Servicing", startTime: "9:52 AM", time: "18:04", signal: "Strong · 5G", connected: true, progress: 28, inspection: false },
    { id: "SAT-240627", worker: "Imran Khan", customer: "Ananya Desai", vehicle: "Kia Seltos", reg: "MH 01 EL 8820", service: "Advance Servicing", startTime: "8:48 AM", time: "31:52", signal: "Reconnecting", connected: false, progress: 45, inspection: true },
  ];

  const filteredSessions = filter === "All" ? sessions
    : filter === "Connected" ? sessions.filter((s) => s.connected)
    : filter === "Disconnected" ? sessions.filter((s) => !s.connected)
    : sessions;

  const connectedCount = sessions.filter((s) => s.connected).length;
  const disconnectedCount = sessions.filter((s) => !s.connected).length;

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {[
          ["Active sessions", String(sessions.length), "Workers on site", Radio],
          ["Connected", String(connectedCount), "Camera streaming", Wifi],
          ["Attention", String(disconnectedCount), disconnectedCount > 0 ? "Connection issues" : "All healthy", disconnectedCount > 0 ? WifiOff : CheckCircle2],
          ["Avg. duration", "30:41", "Per active session", Clock3],
        ].map(([label, value, sub, Icon], index) => {
          const MIcon = Icon as typeof Radio;
          return (
            <div className={cx("metric-card", index === 2 && disconnectedCount > 0 && "warning")} key={String(label)}>
              <span><MIcon size={19} /></span>
              <small>{String(label)}</small>
              <h2>{String(value)}</h2>
              <p>{String(sub)}</p>
            </div>
          );
        })}
      </div>
      <div className="module-heading">
        <div>
          <h2>Active service sessions</h2>
          <p>Camera values and footage are simulated in this prototype.</p>
        </div>
        <div className="filter-cluster">
          {[
            ["All", sessions.length],
            ["Connected", connectedCount],
            ["Disconnected", disconnectedCount],
          ].map(([f, count]) => (
            <button key={String(f)} className={cx(filter === f && "active")} onClick={() => setFilter(String(f))}>
              {String(f)} {count}
            </button>
          ))}
        </div>
      </div>
      <div className="monitor-grid">
        {filteredSessions.map((session) => (
          <article className="monitor-session-card" key={session.id}>
            <div className="monitor-video">
              {session.connected ? (
                <img src={bodycamPov} alt="Simulated first-person service footage" />
              ) : (
                <div className="disconnected-video">
                  <WifiOff size={28} />
                  <span>Stream unavailable</span>
                </div>
              )}
              <span className={cx("session-live", session.connected && "active")}>
                {session.connected ? "SIMULATED LIVE" : "DISCONNECTED"}
              </span>
              {session.connected && (
                <span className="session-time-badge">{session.time}</span>
              )}
            </div>
            <div className="monitor-session-copy">
              <span>{session.id} · Started {session.startTime}</span>
              <h3>{session.service}</h3>
              <p>{session.worker} → {session.customer}</p>
              <small>{session.vehicle} · {session.reg}</small>
              {session.inspection && (
                <div className="insp-badge-row">
                  <span className="insp-badge"><Clipboard size={11} /> Estimate pending</span>
                </div>
              )}
              <div className="monitor-progress-bar">
                <div style={{ width: `${session.progress}%` }} />
              </div>
              <div>
                <span>
                  {session.connected ? <Wifi size={14} /> : <WifiOff size={14} />} {session.signal}
                </span>
                <button onClick={() => setSelectedSession(session.id)}>Open session</button>
              </div>
            </div>
          </article>
        ))}
        {filteredSessions.length === 0 && (
          <div className="admin-empty" style={{ gridColumn: "1/-1" }}>
            <Video size={24} />
            <strong>No sessions match this filter</strong>
            <p>Try another filter to see active sessions.</p>
          </div>
        )}
      </div>

      <Drawer open={selectedSession !== null} title={`Session · ${selectedSession || ""}`} onClose={() => setSelectedSession(null)} wide>
        {selectedSession && (() => {
          const session = sessions.find((s) => s.id === selectedSession);
          if (!session) return null;
          return (
            <>
              <div className="detail-section">
                <div className="monitor-video" style={{ height: 240, margin: 0, borderRadius: 8 }}>
                  {session.connected ? (
                    <img src={bodycamPov} alt="Simulated first-person service footage" />
                  ) : (
                    <div className="disconnected-video">
                      <WifiOff size={36} />
                      <span>Stream unavailable</span>
                    </div>
                  )}
                  <span className={cx("session-live", session.connected && "active")}>
                    {session.connected ? "SIMULATED LIVE" : "DISCONNECTED"}
                  </span>
                </div>
                <div className="admin-notice" style={{ marginTop: 10, background: "var(--soft)", borderColor: "var(--line)", color: "var(--muted)" }}>
                  <Eye size={15} />
                  <span>This is a simulated view. No actual live video connection exists in this prototype.</span>
                </div>
              </div>
              <div className="detail-section">
                <div className="detail-grid">
                  <div className="detail-item"><label>Booking</label><strong>{session.id}</strong></div>
                  <div className="detail-item"><label>Service</label><strong>{session.service}</strong></div>
                  <div className="detail-item"><label>Worker</label><strong>{session.worker}</strong></div>
                  <div className="detail-item"><label>Customer</label><strong>{session.customer}</strong></div>
                  <div className="detail-item"><label>Vehicle</label><strong>{session.vehicle}</strong><small>{session.reg}</small></div>
                  <div className="detail-item"><label>Started</label><strong>{session.startTime}</strong><small>Duration: {session.time}</small></div>
                  <div className="detail-item"><label>Camera</label><strong>{session.connected ? "Connected" : "Disconnected"}</strong><small>{session.signal}</small></div>
                  <div className="detail-item"><label>Progress</label><strong>{session.progress}%</strong></div>
                </div>
              </div>
            </>
          );
        })()}
      </Drawer>
    </div>
  );
}

function ReportsModule() {
  const [dateRange, setDateRange] = useState("This month");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const revenueData = [
    { label: "1 Jun", value: 18400, prev: 15200 },
    { label: "5 Jun", value: 25500, prev: 22100 },
    { label: "9 Jun", value: 21800, prev: 19400 },
    { label: "13 Jun", value: 32600, prev: 28800 },
    { label: "17 Jun", value: 27600, prev: 24200 },
    { label: "21 Jun", value: 36800, prev: 31600 },
    { label: "25 Jun", value: 30100, prev: 26800 },
    { label: "29 Jun", value: 39700, prev: 34200 },
  ];
  const maxRevenue = Math.max(...revenueData.map((d) => Math.max(d.value, d.prev)));

  return (
    <div className="admin-module rpt-module">
      {/* Header */}
      <div className="rpt-header">
        <div>
          <h2>Reports</h2>
          <p>Weekly and monthly operational summaries.</p>
        </div>
        <div className="rpt-header-actions">
          <div className="rpt-date-selector">
            <Calendar size={14} />
            <select value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
              <option>Today</option>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>This month</option>
              <option>Last month</option>
            </select>
          </div>
          <button className="admin-primary">
            <ReceiptText size={14} /> Download report
          </button>
        </div>
      </div>

      {/* Revenue Section */}
      <div className="rpt-row rpt-row-revenue">
        <div className="panel rpt-chart-card">
          <div className="rpt-chart-head">
            <div>
              <h3>Revenue</h3>
              <div className="rpt-chart-value">₹6.82L <span className="rpt-trend up"><TrendingUp size={12} /> +18% vs last month</span></div>
            </div>
            <div className="rpt-legend">
              <span><i style={{ background: "var(--blue)" }} /> This month</span>
              <span><i style={{ background: "var(--line)" }} /> Last month</span>
            </div>
          </div>
          <div className="rpt-bar-chart">
            <div className="rpt-bar-y-axis">
              {[40, 30, 20, 10, 0].map((v) => <span key={v}>₹{v}K</span>)}
            </div>
            <div className="rpt-bar-area">
              <div className="rpt-bar-gridlines">
                {[0, 1, 2, 3, 4].map((i) => <div key={i} className="rpt-gridline" />)}
              </div>
              <div className="rpt-bars-container">
                {revenueData.map((d, i) => (
                  <div key={i} className="rpt-bar-group" onMouseEnter={() => setHoveredBar(i)} onMouseLeave={() => setHoveredBar(null)}>
                    <div className="rpt-bar prev" style={{ height: `${(d.prev / maxRevenue) * 100}%` }} />
                    <div className="rpt-bar current" style={{ height: `${(d.value / maxRevenue) * 100}%` }} />
                    {hoveredBar === i && (
                      <div className="rpt-tooltip">
                        <strong>{d.label}</strong>
                        <span>₹{(d.value / 1000).toFixed(1)}K</span>
                        <small>Prev: ₹{(d.prev / 1000).toFixed(1)}K</small>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="rpt-bar-x-axis">
                {revenueData.map((d, i) => <span key={i}>{d.label}</span>)}
              </div>
            </div>
          </div>
        </div>

        <div className="rpt-side-col">
          {/* Revenue by service */}
          <div className="panel rpt-service-card">
            <h3>Revenue by service</h3>
            {[
              { name: "Advance Servicing", pct: 58, amount: "₹3.96L", color: "var(--blue)" },
              { name: "Standard Servicing", pct: 34, amount: "₹2.32L", color: "var(--blue-dark)" },
              { name: "Add-ons", pct: 8, amount: "₹54K", color: "var(--muted)" },
            ].map((s) => (
              <div key={s.name} className="rpt-service-row">
                <div className="rpt-service-label">
                  <span>{s.name}</span>
                  <strong>{s.amount}</strong>
                </div>
                <div className="rpt-progress-track">
                  <div className="rpt-progress-fill" style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
                <small>{s.pct}%</small>
              </div>
            ))}
          </div>

          {/* Cancellation donut */}
          <div className="panel rpt-cancel-card">
            <h3>Cancellations</h3>
            <div className="rpt-cancel-layout">
              <div className="rpt-donut-wrap">
                <svg viewBox="0 0 36 36" className="rpt-donut">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--line)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--amber)" strokeWidth="3" strokeDasharray="82 18" strokeDashoffset="25" strokeLinecap="round" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--red)" strokeWidth="3" strokeDasharray="18 82" strokeDashoffset="43" strokeLinecap="round" />
                </svg>
                <div className="rpt-donut-label">
                  <strong>4.7%</strong>
                  <small>rate</small>
                </div>
              </div>
              <div className="rpt-cancel-legend">
                <div><i style={{ background: "var(--amber)" }} /> Customer <strong>82%</strong></div>
                <div><i style={{ background: "var(--red)" }} /> Operations <strong>18%</strong></div>
                <div className="rpt-cancel-sub"><Clock3 size={11} /> Avg. 2.4 hrs before</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="rpt-kpi-row">
        <h3 className="rpt-section-title">Booking performance</h3>
        <div className="rpt-kpi-grid">
          {[
            { label: "Completion rate", value: "94.2%", delta: "+1.8%", trend: "up", icon: CheckCircle2 },
            { label: "Avg. service time", value: "98 min", delta: "−4 min", trend: "up", icon: Timer },
            { label: "On-time arrival", value: "91%", delta: "+3%", trend: "up", icon: Clock3 },
            { label: "Customer NPS", value: "72", delta: "+5", trend: "up", icon: Star },
          ].map(({ label, value, delta, trend, icon: Ic }) => (
            <div key={label} className="panel rpt-kpi-card">
              <div className="rpt-kpi-icon"><Ic size={16} /></div>
              <small>{label}</small>
              <strong>{value}</strong>
              <span className={cx("rpt-delta", trend)}>{delta}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Worker & Service stats */}
      <div className="rpt-row rpt-row-bottom">
        <div className="panel rpt-util-card">
          <h3>Worker utilisation</h3>
          <div className="rpt-gauge-grid">
            {[
              { label: "Utilisation rate", value: 84, suffix: "%", color: "var(--blue)" },
              { label: "Camera compliance", value: 96, suffix: "%", color: "var(--green)" },
            ].map((g) => (
              <div key={g.label} className="rpt-gauge-item">
                <svg viewBox="0 0 36 36" className="rpt-gauge-ring">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--soft)" strokeWidth="3" />
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke={g.color} strokeWidth="3" strokeDasharray={`${g.value} ${100 - g.value}`} strokeDashoffset="25" strokeLinecap="round" />
                </svg>
                <div className="rpt-gauge-center"><strong>{g.value}{g.suffix}</strong></div>
                <small>{g.label}</small>
              </div>
            ))}
            <div className="rpt-util-stats">
              <div><small>Avg. jobs/day</small><strong>3.4</strong></div>
              <div><small>Avg. idle time</small><strong>42 min</strong></div>
            </div>
          </div>
        </div>

        <div className="panel rpt-completion-card">
          <h3>Service completion</h3>
          <div className="rpt-completion-grid">
            {[
              { label: "Total completed", value: "1,842", icon: CheckCircle2, color: "var(--green)" },
              { label: "This month", value: "284", icon: Calendar, color: "var(--blue)" },
              { label: "Repeat bookings", value: "64%", icon: UserCheck, color: "var(--blue-dark)" },
              { label: "Inspection reports", value: "312", icon: Clipboard, color: "var(--amber)" },
            ].map(({ label, value, icon: Ic, color }) => (
              <div key={label} className="rpt-completion-item">
                <div className="rpt-completion-icon" style={{ color, background: `${color}14` }}><Ic size={15} /></div>
                <div>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsModule() {
  const [serviceAreas, setServiceAreas] = useState([
    { name: "Bandra", active: true, workers: 8 },
    { name: "Andheri", active: true, workers: 12 },
    { name: "Juhu", active: true, workers: 5 },
    { name: "Worli", active: true, workers: 6 },
    { name: "Dadar", active: true, workers: 7 },
    { name: "Parel", active: true, workers: 4 },
    { name: "Powai", active: false, workers: 0 },
    { name: "Colaba", active: false, workers: 0 },
  ]);
  const [editingBookingRules, setEditingBookingRules] = useState(false);
  const [savedBookingRules, setSavedBookingRules] = useState<null | typeof bookingRules>(null);
  const [bookingRules, setBookingRules] = useState([
    { title: "Operating hours", value: "8:00 AM – 7:00 PM", desc: "Hours when bookings can be scheduled" },
    { title: "Slot duration", value: "90 minutes", desc: "Default time allocated per service" },
    { title: "Buffer between slots", value: "30 minutes", desc: "Travel and prep time between jobs" },
    { title: "Max bookings per slot", value: "Based on worker count", desc: "Dynamically calculated from active workers" },
    { title: "Advance booking limit", value: "Up to 7 days ahead", desc: "How far in advance customers can book" },
    { title: "Same-day cutoff", value: "2 hours before slot", desc: "Minimum notice for same-day bookings" },
  ]);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [cameraPolicy, setCameraPolicy] = useState({
    consentRequired: true,
    autoConnect: true,
    audioRecording: false,
    adminAccess: true,
    customerAccess: false,
    retentionDays: 7,
  });
  const [allocationRules, setAllocationRules] = useState({
    primaryFactor: "Skill match",
    distanceWeight: "High",
    autoAssign: true,
    maxConcurrent: 2,
    prioritiseRating: true,
  });

  const showFeedback = (msg: string) => { setSaveFeedback(msg); setTimeout(() => setSaveFeedback(null), 2500); };
  const activeAreas = serviceAreas.filter((a) => a.active).length;

  return (
    <div className="admin-module stg-module">
      {/* Header */}
      <div className="rpt-header">
        <div>
          <h2>Settings</h2>
          <p>Manage platform configuration and operational preferences.</p>
        </div>
      </div>

      {/* Save feedback toast */}
      {saveFeedback && (
        <div className="stg-toast">
          <CheckCircle2 size={15} />
          <span>{saveFeedback}</span>
        </div>
      )}

      {/* Service Areas */}
      <div className="stg-section">
        <div className="stg-section-head">
          <div className="stg-section-icon"><MapPin size={16} /></div>
          <div>
            <h3>Service areas & coverage</h3>
            <p>{activeAreas} of {serviceAreas.length} areas active. Toggle to control where Sparkle operates.</p>
          </div>
        </div>
        <div className="stg-areas-grid">
          {serviceAreas.map((area, idx) => (
            <div key={area.name} className={cx("stg-area-card", area.active && "active")}>
              <div className="stg-area-top">
                <div className="stg-area-pin"><MapPin size={14} /></div>
                <div className="stg-area-info">
                  <strong>{area.name}</strong>
                  {area.active ? <small>{area.workers} workers assigned</small> : <small>Not active</small>}
                </div>
                <button
                  className={cx("toggle-btn", area.active && "on")}
                  onClick={() => setServiceAreas(serviceAreas.map((a, i) => i === idx ? { ...a, active: !a.active } : a))}
                >
                  <i />
                </button>
              </div>
              <div className="stg-area-status">
                <span className={cx("status-pill", area.active ? "arrived" : "attention")}>{area.active ? "Active" : "Inactive"}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Rules */}
      <div className="stg-section">
        <div className="stg-section-head">
          <div className="stg-section-icon"><Calendar size={16} /></div>
          <div>
            <h3>Booking availability rules</h3>
            <p>Configure scheduling constraints and time slot settings.</p>
          </div>
          <button
            className="action-btn small"
            style={{ marginLeft: "auto" }}
            onClick={() => {
              if (!editingBookingRules) {
                setSavedBookingRules([...bookingRules]);
              }
              setEditingBookingRules(!editingBookingRules);
            }}
          >
            <Edit3 size={12} /> {editingBookingRules ? "Done" : "Edit"}
          </button>
        </div>
        <div className="stg-rules-grid">
          {bookingRules.map((rule, idx) => (
            <div className="stg-rule-card panel" key={rule.title}>
              <div className="stg-rule-label">
                <strong>{rule.title}</strong>
                <small>{rule.desc}</small>
              </div>
              {editingBookingRules ? (
                <input
                  className="stg-rule-input"
                  value={rule.value}
                  onChange={(e) => setBookingRules(bookingRules.map((r, i) => i === idx ? { ...r, value: e.target.value } : r))}
                />
              ) : (
                <div className="stg-rule-value">{rule.value}</div>
              )}
            </div>
          ))}
        </div>
        {editingBookingRules && (
          <div className="stg-actions-row">
            <button className="action-btn small" onClick={() => { setBookingRules(savedBookingRules || bookingRules); setEditingBookingRules(false); }}>Cancel</button>
            <button className="admin-primary small" onClick={() => { setEditingBookingRules(false); showFeedback("Booking rules saved."); }}>
              <Save size={12} /> Save changes
            </button>
          </div>
        )}
      </div>

      {/* Config Panels */}
      <div className="stg-section">
        <div className="stg-section-head">
          <div className="stg-section-icon"><Settings size={16} /></div>
          <div>
            <h3>Platform configuration</h3>
            <p>Worker allocation, camera policies, and other operational settings.</p>
          </div>
        </div>
        <div className="stg-config-grid">
          {[
            { key: "allocation", icon: Zap, title: "Allocation rules", desc: "Skill match, distance weighting, auto-assign", status: `Primary: ${allocationRules.primaryFactor}` },
            { key: "camera", icon: Camera, title: "Camera policy", desc: "Consent, connection, audio and access rules", status: cameraPolicy.consentRequired ? "Consent required" : "No consent required" },
            { key: "payment", icon: WalletCards, title: "Payment capture", desc: "Full prepayment at booking", status: "Decision pending" },
            { key: "notifications", icon: Bell, title: "Notifications", desc: "SMS, WhatsApp and in-app booking alerts", status: "All channels active" },
            { key: "admin-access", icon: Shield, title: "Admin access", desc: "Role-based permissions for team members", status: "12 members" },
            { key: "retention", icon: History, title: "Data retention", desc: "Service evidence and inspection report storage", status: `${cameraPolicy.retentionDays} day recording retention` },
          ].map(({ key, icon: Ic, title, desc, status }) => (
            <button
              key={key}
              className={cx("panel stg-config-card", (key === "allocation" || key === "camera") && "clickable")}
              onClick={() => { if (key === "allocation" || key === "camera") setOpenPanel(openPanel === key ? null : key); }}
            >
              <div className="stg-config-icon"><Ic size={17} /></div>
              <div className="stg-config-body">
                <strong>{title}</strong>
                <small>{desc}</small>
                <div className="stg-config-status">{status}</div>
              </div>
              {(key === "allocation" || key === "camera") ? (
                <ChevronRight size={16} style={{ transform: openPanel === key ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Allocation Drawer */}
      <Drawer open={openPanel === "allocation"} title="Allocation rules" onClose={() => setOpenPanel(null)}>
        <p style={{ fontSize: "12px", color: "var(--muted)", marginBottom: 16 }}>Configure how workers are automatically assigned to bookings. These are prototype settings.</p>
        <FormField label="Primary factor" value={allocationRules.primaryFactor} options={["Skill match", "Distance", "Rating", "Availability"]} onSelect={(v) => setAllocationRules({ ...allocationRules, primaryFactor: v })} />
        <FormField label="Distance weight" value={allocationRules.distanceWeight} options={["Low", "Medium", "High"]} onSelect={(v) => setAllocationRules({ ...allocationRules, distanceWeight: v })} />
        <div className="toggle-row">
          <span>Auto-assign workers</span>
          <button className={cx("toggle-btn", allocationRules.autoAssign && "on")} onClick={() => setAllocationRules({ ...allocationRules, autoAssign: !allocationRules.autoAssign })}><i /></button>
        </div>
        <div className="toggle-row">
          <span>Prioritise higher-rated workers</span>
          <button className={cx("toggle-btn", allocationRules.prioritiseRating && "on")} onClick={() => setAllocationRules({ ...allocationRules, prioritiseRating: !allocationRules.prioritiseRating })}><i /></button>
        </div>
        <FormField label="Max concurrent jobs per worker" value={String(allocationRules.maxConcurrent)} options={["1", "2", "3"]} onSelect={(v) => setAllocationRules({ ...allocationRules, maxConcurrent: Number(v) })} />
        <div className="drawer-footer">
          <PrimaryButton onClick={() => { setOpenPanel(null); showFeedback("Allocation rules saved."); }}><Save size={14} /> Save allocation rules</PrimaryButton>
        </div>
      </Drawer>

      {/* Camera Drawer */}
      <Drawer open={openPanel === "camera"} title="Camera policy" onClose={() => setOpenPanel(null)}>
        <p style={{ fontSize: "12px", color: "var(--muted)", marginBottom: 16 }}>Configure camera and recording policies for service sessions. These are prototype settings.</p>
        {[
          { key: "consentRequired" as const, icon: Shield, label: "Customer consent required" },
          { key: "autoConnect" as const, icon: Camera, label: "Auto-connect on arrival" },
          { key: "audioRecording" as const, icon: cameraPolicy.audioRecording ? Mic : MicOff, label: "Audio recording" },
          { key: "adminAccess" as const, icon: Lock, label: "Admin live access" },
          { key: "customerAccess" as const, icon: Eye, label: "Customer playback access" },
        ].map(({ key, icon: Ic, label }) => (
          <div key={key} className="toggle-row" style={{ borderBottom: "1px solid var(--line)", paddingBottom: 12 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Ic size={15} /> {label}</span>
            <button className={cx("toggle-btn", cameraPolicy[key] && "on")} onClick={() => setCameraPolicy({ ...cameraPolicy, [key]: !cameraPolicy[key] })}><i /></button>
          </div>
        ))}
        <FormField label="Recording retention" value={`${cameraPolicy.retentionDays} days`} options={["3 days", "7 days", "14 days", "30 days"]} onSelect={(v) => setCameraPolicy({ ...cameraPolicy, retentionDays: parseInt(v) })} />
        <div className="drawer-footer">
          <PrimaryButton onClick={() => { setOpenPanel(null); showFeedback("Camera policy saved."); }}>
            <Save size={14} /> Save camera policy
          </PrimaryButton>
        </div>
      </Drawer>
    </div>
  );
}

function PaymentsModule() {
  const [filter, setFilter] = useState("All");
  const data = adminModuleData.Payments;
  const filteredRows = useMemo(() => {
    if (filter === "All") return data.rows;
    return data.rows.filter((r) => r[6] === filter);
  }, [filter]);

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {data.metrics.map(([label, value, sub], index) => (
          <div className={cx("metric-card", index === 2 && "warning")} key={label}>
            <span>
              {index === 0 ? <TrendingUp size={19} /> : index === 1 ? <WalletCards size={19} /> : index === 2 ? <Clock3 size={19} /> : <ReceiptText size={19} />}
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
            <h2>Transactions</h2>
            <p>Payment capture, worker payouts, and refunds.</p>
          </div>
          <div className="module-tools">
            {["All", "Captured", "Pending", "Refunded"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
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
              {filteredRows.map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><strong>{row[1]}</strong></td>
                  <td><strong>{row[2]}</strong></td>
                  <td><strong>{row[3]}</strong></td>
                  <td><strong>{row[4]}</strong></td>
                  <td><strong>{row[5]}</strong></td>
                  <td>
                    <span className={cx("status-pill", row[6] === "Captured" ? "arrived" : row[6] === "Pending" ? "en-route" : "attention")}>
                      {row[6]}
                    </span>
                  </td>
                  <td><strong>{row[7]}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRows.length === 0 && (
          <div className="admin-empty">
            <WalletCards size={24} />
            <strong>No transactions match</strong>
            <p>Try another filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function IssuesModule() {
  const [filter, setFilter] = useState("All");
  const data = adminModuleData.Issues;
  const filteredRows = useMemo(() => {
    if (filter === "All") return data.rows;
    if (filter === "Open") return data.rows.filter((r) => r[7] !== "Resolved");
    if (filter === "High") return data.rows.filter((r) => r[4] === "High");
    if (filter === "Resolved") return data.rows.filter((r) => r[7] === "Resolved");
    return data.rows;
  }, [filter]);

  return (
    <div className="admin-module">
      <div className="metric-grid module-metrics">
        {data.metrics.map(([label, value, sub], index) => (
          <div className={cx("metric-card", index === 0 && "warning")} key={label}>
            <span>
              {index === 0 ? <AlertCircle size={19} /> : index === 1 ? <Video size={19} /> : index === 2 ? <WalletCards size={19} /> : <Clock3 size={19} />}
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
            <h2>Issue tracker</h2>
            <p>Operational issues, camera disconnects, and service disruptions.</p>
          </div>
          <div className="module-tools">
            {["All", "Open", "High", "Resolved"].map((item) => (
              <button key={item} className={cx(filter === item && "active")} onClick={() => setFilter(item)}>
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
              {filteredRows.map((row) => (
                <tr key={row[0]}>
                  <td><strong>{row[0]}</strong></td>
                  <td><strong>{row[1]}</strong></td>
                  <td><strong>{row[2]}</strong></td>
                  <td><strong>{row[3]}</strong></td>
                  <td>
                    <span className={cx("status-pill", row[4] === "High" ? "attention" : row[4] === "Medium" ? "en-route" : "arrived")}>
                      {row[4]}
                    </span>
                  </td>
                  <td><strong>{row[5]}</strong></td>
                  <td><strong>{row[6]}</strong></td>
                  <td>
                    <span className={cx("status-pill", row[7] === "Resolved" ? "arrived" : row[7] === "Investigating" ? "en-route" : "in-service")}>
                      {row[7]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRows.length === 0 && (
          <div className="admin-empty">
            <AlertCircle size={24} />
            <strong>No matching issues</strong>
            <p>Try another filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ServiceCatalogueModule() {
  const [catFilter, setCatFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(services.map((s) => s.category)))];
  const filtered = catFilter === "All" ? services : services.filter((s) => s.category === catFilter);
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="svc-module">
      <div className="module-header">
        <h1>Service Catalogue</h1>
        <span className="module-count">{services.length} services</span>
      </div>
      <div className="svc-filters">
        {categories.map((c) => (
          <button key={c} className={cx("filter-pill", catFilter === c && "active")} onClick={() => setCatFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="svc-grid">
        {filtered.map((s) => (
          <div className={cx("svc-card", expanded === s.id && "expanded")} key={s.id}>
            <div className="svc-card-head" onClick={() => setExpanded(expanded === s.id ? null : s.id)}>
              <div>
                <span className="svc-category-tag">{s.category}</span>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </div>
              <div className="svc-card-meta">
                <strong>₹{s.price.toLocaleString("en-IN")}</strong>
                <small>{s.duration}</small>
                <ChevronDown size={16} />
              </div>
            </div>
            {expanded === s.id && (
              <div className="svc-card-details">
                <h4>Vehicle-wise pricing</h4>
                <div className="svc-price-table">
                  {["Hatchback", "Sedan", "SUV", "Luxury"].map((cat) => (
                    <div key={cat}>
                      <span>{cat}</span>
                      <strong>₹{(s.price * (cat === "Hatchback" ? 0.85 : cat === "Sedan" ? 1 : cat === "SUV" ? 1.2 : 1.5)).toFixed(0)}</strong>
                    </div>
                  ))}
                </div>
                <h4>Checklist</h4>
                <div className="svc-checklist">
                  {s.included.map((item) => (
                    <div key={item}>
                      <Check size={13} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="svc-card-actions">
                  <button><Edit3 size={14} /> Edit service</button>
                  <button><Power size={14} /> {s.active ? "Deactivate" : "Activate"}</button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function OverviewModule({
  bookings,
  unassigned,
  pendingApprovals,
  selected,
  setSelected,
  setTab,
  onSelectBooking,
}: {
  bookings: FullBooking[];
  unassigned: number;
  pendingApprovals: number;
  selected: string;
  setSelected: (id: string) => void;
  setTab: (tab: string) => void;
  onSelectBooking: (b: FullBooking) => void;
}) {
  const [overviewBookingFilter, setOverviewBookingFilter] = useState("All");
  const activeBookings = bookings.filter((b) => b.status !== "cancelled" && b.status !== "service-completed");
  const inService = bookings.filter((b) => b.status === "service-in-progress");
  const onlineWorkers = demoWorkers.filter((w) => w.availability !== "offline");
  const availableWorkers = demoWorkers.filter((w) => w.availability === "available");

  const filteredOverviewBookings = useMemo(() => {
    const live = bookings.filter((b) => b.status !== "cancelled" && b.status !== "service-completed");
    if (overviewBookingFilter === "All") return live;
    if (overviewBookingFilter === "Active") return bookings.filter((b) => b.status === "service-in-progress");
    if (overviewBookingFilter === "Awaiting worker") return bookings.filter((b) => b.workerName === "Unassigned" && b.status !== "cancelled");
    if (overviewBookingFilter === "Upcoming") return bookings.filter((b) => b.status === "confirmed" || b.status === "mechanic-assigned");
    if (overviewBookingFilter === "Completed") return bookings.filter((b) => b.status === "service-completed");
    return live;
  }, [bookings, overviewBookingFilter]);

  const kpiCards: { label: string; value: string; sub: string; Icon: typeof ReceiptText; warning?: boolean; nav?: string }[] = [
    { label: "Bookings today", value: String(activeBookings.length), sub: `+14% vs last Thu`, Icon: ReceiptText, nav: "Bookings" },
    { label: "Active services", value: String(inService.length), sub: "Live now", Icon: Radio, nav: "Live monitoring" },
    { label: "Workers online", value: String(onlineWorkers.length), sub: `${availableWorkers.length} available`, Icon: UsersRound, nav: "Workers" },
    { label: "Revenue today", value: "₹1.86L", sub: "+18% vs last Thu", Icon: IndianRupee, nav: "Payments" },
    { label: "Unassigned jobs", value: String(unassigned), sub: unassigned > 0 ? "Needs attention" : "All assigned", Icon: UserCheck, warning: unassigned > 0, nav: "Bookings" },
    { label: "Pending approvals", value: String(pendingApprovals), sub: "Inspection estimates", Icon: Clipboard, nav: "Inspections" },
    { label: "Customer rating", value: "4.8 / 5", sub: "2,186 reviews", Icon: Star, nav: "Customers" },
    { label: "Exceptions", value: "3", sub: "Needs review", Icon: AlertCircle, warning: true, nav: "Issues" },
  ];

  return (
    <>
      <div className="ops-banner" onClick={() => setTab("Live monitoring")} style={{ cursor: "pointer" }}>
        <div>
          <span className="pulse-dot" />
          <strong>Operations healthy</strong>
        </div>
        <div className="ops-banner-stats">
          <span><Camera size={13} /> 18/20 cameras</span>
          <span><Clock3 size={13} /> 94% on-time</span>
          <span><Radio size={13} /> {inService.length} active sessions</span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); setTab("Live monitoring"); }}>
          Open live monitor <ArrowRight size={15} />
        </button>
      </div>
      <div className="metric-grid">
        {kpiCards.map((card) => (
          <div
            className={cx("metric-card", card.warning && "warning", "clickable")}
            key={card.label}
            onClick={() => card.nav && setTab(card.nav)}
          >
            <span>
              <card.Icon size={19} />
            </span>
            <small>{card.label}</small>
            <h2>{card.value}</h2>
            <p>
              {card.sub.startsWith("+") && <TrendingUp size={11} />}
              {card.sub}
            </p>
          </div>
        ))}
      </div>
      <div className="overview-insights">
        <WeeklyBookingsChart />
        <RevenueChart />
        <div className="panel activity-panel">
          <h3>Service mix</h3>
          {[
            ["Advance Servicing", 58, "₹3.96L"],
            ["Standard Servicing", 34, "₹2.32L"],
            ["Add-ons", 8, "₹54K"],
          ].map(([name, pct, rev]) => (
            <div key={String(name)} className="service-mix-row">
              <span>{String(name)}</span>
              <div className="mix-bar"><div style={{ width: `${pct}%` }} /></div>
              <strong>{pct}%</strong>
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
              <button onClick={() => setTab("Bookings")}>View all</button>
            </div>
          </div>
          <div className="booking-tabs">
            {["All", "Active", "Awaiting worker", "Upcoming", "Completed"].map((f) => {
              const count = f === "All" ? activeBookings.length
                : f === "Active" ? inService.length
                : f === "Awaiting worker" ? unassigned
                : f === "Upcoming" ? bookings.filter((b) => b.status === "confirmed" || b.status === "mechanic-assigned").length
                : bookings.filter((b) => b.status === "service-completed").length;
              return (
                <button
                  key={f}
                  className={cx(overviewBookingFilter === f && "active")}
                  onClick={() => setOverviewBookingFilter(f)}
                >
                  {f} <b>{count}</b>
                </button>
              );
            })}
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
              {filteredOverviewBookings.length === 0 ? (
                <tr><td colSpan={6} style={{ textAlign: "center", padding: "32px 0", color: "var(--muted)", fontSize: "8px" }}>No bookings match this filter.</td></tr>
              ) : (
                filteredOverviewBookings.slice(0, 6).map((b) => {
                  const cameraState = b.status === "service-in-progress" ? "Live · 42m"
                    : b.workerName === "Unassigned" || b.workerName === "Not assigned" ? "—"
                    : b.id === "SAT-240627" ? "Reconnecting"
                    : b.status === "service-completed" ? "Ended"
                    : "Ready";
                  return (
                    <tr
                      key={b.id}
                      className={cx(selected === b.id && "selected")}
                      onClick={() => { setSelected(b.id); onSelectBooking(b); }}
                    >
                      <td>
                        <strong>{b.id}</strong>
                        <small>{b.serviceName}</small>
                      </td>
                      <td>
                        <strong>{b.customerName}</strong>
                        <small>{b.vehicleName} · {b.vehicleReg}</small>
                      </td>
                      <td>
                        <strong>{b.slot}</strong>
                        <small>{b.date}</small>
                      </td>
                      <td>
                        <span className="table-worker">
                          <i>{b.workerName.split(" ").map((p) => p[0]).join("").slice(0, 2)}</i>
                          <strong>{b.workerName}</strong>
                        </span>
                      </td>
                      <td>
                        <span className={cx("camera-status", cameraState.includes("Live") && "live", cameraState.includes("Reconnect") && "warning")}>
                          <Camera size={13} />
                          {cameraState}
                        </span>
                      </td>
                      <td>
                        <span className={cx("status-pill", statusClass[b.status])}>
                          {statusLabel[b.status]}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
      <div className="exceptions-row">
        <div className="panel exception-card" onClick={() => setTab("Issues")} style={{ cursor: "pointer" }}>
          <span className="exception-icon amber"><Timer size={18} /></span>
          <div>
            <span>DELAYED ARRIVAL</span>
            <strong>SAT-240614 · 18 min late</strong>
            <p>Customer notified automatically</p>
          </div>
          <button>Review <ChevronRight size={15} /></button>
        </div>
        <div className="panel exception-card" onClick={() => setTab("Live monitoring")} style={{ cursor: "pointer" }}>
          <span className="exception-icon red"><WifiOff size={18} /></span>
          <div>
            <span>CAMERA CONNECTION</span>
            <strong>SAT-240627 · Reconnecting</strong>
            <p>Offline for 2m 14s</p>
          </div>
          <button>Open <ChevronRight size={15} /></button>
        </div>
        <div className="panel exception-card" onClick={() => setTab("Issues")} style={{ cursor: "pointer" }}>
          <span className="exception-icon blue"><MessageSquareText size={18} /></span>
          <div>
            <span>NEW COMPLAINT</span>
            <strong>Service quality · Medium</strong>
            <p>Evidence package attached</p>
          </div>
          <button>Assign <ChevronRight size={15} /></button>
        </div>
      </div>
    </>
  );
}

export default function App() {
  const [tab, setTab] = useState("Overview");
  const [selected, setSelected] = useState("SAT-240619");
  const [bookings, setBookings] = useState<FullBooking[]>(demoBookings);
  const [selectedBooking, setSelectedBooking] = useState<FullBooking | null>(null);
  const [selectedWorker, setSelectedWorker] = useState<WorkerRecord | null>(null);
  const [showCreateBooking, setShowCreateBooking] = useState(false);
  const [showAddWorker, setShowAddWorker] = useState(false);

  const handleStatusChange = (id: string, status: BookingStatus) => {
    setBookings(bookings.map((b) => b.id === id ? { ...b, status } : b));
    setSelectedBooking(null);
  };
  const handleCancel = (id: string) => {
    setBookings(bookings.map((b) => b.id === id ? { ...b, status: "cancelled" as BookingStatus } : b));
    setSelectedBooking(null);
  };

  const unassigned = bookings.filter((b) => b.workerName === "Unassigned" && b.status !== "cancelled").length;
  const pendingApprovals = bookings.filter((b) => b.inspectionItems.some((i) => i.approval === "pending")).length;

  const tabs = [
    "Overview",
    "Bookings",
    "Customers",
    "Workers",
    "Inspections",
    "Live monitoring",
    "Payments",
    "Reports",
    "Service Catalogue",
    "Issues",
    "Settings",
  ];

  const renderContent = () => {
    switch (tab) {
      case "Bookings":
        return <BookingsModule bookings={bookings} onSelectBooking={setSelectedBooking} />;
      case "Workers":
        return <WorkersModule workers={demoWorkers} onSelectWorker={setSelectedWorker} onAddWorker={() => setShowAddWorker(true)} />;
      case "Inspections":
        return <InspectionsModule />;
      case "Customers":
        return <CustomersModule />;
      case "Live monitoring":
        return <LiveMonitoringModule />;
      case "Reports":
        return <ReportsModule />;
      case "Settings":
        return <SettingsModule />;
      case "Payments":
        return <PaymentsModule />;
      case "Issues":
        return <IssuesModule />;
      case "Service Catalogue":
        return <ServiceCatalogueModule />;
      default:
        return null;
    }
  };

  return (
    <main className="admin-canvas">
      <aside className="admin-sidebar">
        <Logo />
        <div className="admin-nav-label">OPERATIONS</div>
        <nav>
          {tabs.map((item) => {
            const icons: Record<string, typeof Gauge> = {
              Overview: Gauge,
              Bookings: ReceiptText,
              Customers: UserRound,
              Workers: UsersRound,
              Inspections: Clipboard,
              "Live monitoring": Video,
              Payments: WalletCards,
              Reports: History,
              Issues: AlertCircle,
              "Service Catalogue": Wrench,
              Settings: SlidersHorizontal,
            };
            const I = icons[item];
            return (
              <button
                key={item}
                className={cx(tab === item && "active")}
                onClick={() => setTab(item)}
              >
                <I size={18} />
                {item}
                {item === "Issues" && <b>3</b>}
                {item === "Inspections" && pendingApprovals > 0 && <b>{pendingApprovals}</b>}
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
            <button className="admin-search" onClick={() => setTab("Bookings")}>
              <Search size={16} /> Search booking, customer…
            </button>
            <button className="icon-button">
              <Bell size={18} />
              <i />
            </button>
            <button className="admin-primary" onClick={() => setShowCreateBooking(true)}>
              <Plus size={16} /> Create booking
            </button>
          </div>
        </header>
        <div className="admin-content">
          {tab === "Overview" ? (
            <OverviewModule
              bookings={bookings}
              unassigned={unassigned}
              pendingApprovals={pendingApprovals}
              selected={selected}
              setSelected={setSelected}
              setTab={setTab}
              onSelectBooking={setSelectedBooking}
            />
          ) : (
            renderContent()
          )}
        </div>
      </section>

      {selectedBooking && (
        <BookingDetailDrawer
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
          onStatusChange={handleStatusChange}
          onCancel={handleCancel}
        />
      )}
      {selectedWorker && (
        <WorkerDetailDrawer
          worker={selectedWorker}
          onClose={() => setSelectedWorker(null)}
        />
      )}
      <CreateBookingDrawer open={showCreateBooking} onClose={() => setShowCreateBooking(false)} />
      <AddWorkerDrawer open={showAddWorker} onClose={() => setShowAddWorker(false)} />
    </main>
  );
}
