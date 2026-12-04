import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Headphones,
  Home,
  MapPin,
  Navigation,
  Phone,
  Radio,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Star,
  Timer,
  TrendingUp,
  UserRound,
  Video,
  WalletCards,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { Logo, PrimaryButton, cx } from "@sparkle/shared-ui";
import bodycamPov from "./assets/bodycam-pov.png";

type WorkerStep = "dashboard" | "jobs" | "job" | "verify" | "session" | "earnings" | "profile";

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

export default function App() {
  const [step, setStep] = useState<WorkerStep>("dashboard");
  const [online, setOnline] = useState(true);
  const [checks, setChecks] = useState([true, true, false, false]);
  const [tasks, setTasks] = useState([true, true, false, false, false, false, false, false]);
  const [jobTab, setJobTab] = useState("New Requests");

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
            <strong>{online ? "You're available" : "You're offline"}</strong>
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
    <div className="app-container">
      {screen}
    </div>
  );
}
