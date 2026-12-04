import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Bell,
  Camera,
  Check,
  ChevronRight,
  Clock3,
  Gauge,
  Headphones,
  History,
  IndianRupee,
  MapPin,
  MessageSquareText,
  MoreHorizontal,
  Phone,
  Plus,
  Radio,
  ReceiptText,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Star,
  Timer,
  TrendingUp,
  UserCheck,
  UserRound,
  UsersRound,
  Video,
  WalletCards,
  Wifi,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import { services } from "@sparkle/shared-types";
import { Logo, PrimaryButton, cx } from "@sparkle/shared-ui";
import bodycamPov from "./assets/bodycam-pov.png";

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

export default function App() {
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
                          "Rhea D'Souza",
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
