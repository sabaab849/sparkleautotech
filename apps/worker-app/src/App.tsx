import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardCheck,
  Clock3,
  FileText,
  Gauge,
  Headphones,
  Home,
  Image,
  MapPin,
  Navigation,
  Phone,
  Plus,
  Radio,
  ReceiptText,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Star,
  Timer,
  TrendingUp,
  Upload,
  UserRound,
  Video,
  Wifi,
  WifiOff,
  X,
  Zap,
} from "lucide-react";
import {
  demoInspectionItems,
  type InspectionItem,
  type ApprovalStatus,
  type InspectionStatus,
} from "@sparkle/shared-types";
import { Logo, PrimaryButton, cx } from "@sparkle/shared-ui";
import bodycamPov from "./assets/bodycam-pov.png";

type WorkerStep =
  | "dashboard"
  | "jobs"
  | "job"
  | "verify"
  | "inspect"
  | "estimate"
  | "approval"
  | "session"
  | "complete"
  | "profile";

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

function StatusBadge({ status }: { status: InspectionStatus }) {
  const labels: Record<InspectionStatus, string> = {
    good: "Good",
    attention: "Needs attention",
    urgent: "Urgent",
  };
  return (
    <span className={cx("inspection-status-badge", status)}>
      {labels[status]}
    </span>
  );
}

function ApprovalBadge({ approval }: { approval: ApprovalStatus }) {
  const labels: Record<ApprovalStatus, string> = {
    pending: "Pending",
    approved: "Approved",
    rejected: "Rejected",
  };
  return (
    <span className={cx("approval-badge", approval)}>
      {labels[approval]}
    </span>
  );
}

export default function App() {
  const [step, setStep] = useState<WorkerStep>("dashboard");
  const [online, setOnline] = useState(true);
  const [checks, setChecks] = useState([true, true, false, false]);
  const [cameraStatus, setCameraStatus] = useState<"connected" | "testing" | "failed">("connected");
  const [tasks, setTasks] = useState([true, true, false, false, false, false, false, false]);
  const [jobTab, setJobTab] = useState("New Requests");

  const [inspectionItems, setInspectionItems] = useState<InspectionItem[]>(
    demoInspectionItems.map((item) => ({ ...item }))
  );
  const [addingFinding, setAddingFinding] = useState(false);
  const [newFinding, setNewFinding] = useState({ name: "", description: "", cost: "" });
  const [estimateSubmitted, setEstimateSubmitted] = useState(false);
  const [completionState, setCompletionState] = useState<"review" | "uploading" | "submitted">("review");
  const [tripStarted, setTripStarted] = useState(false);
  const [beforePhotos, setBeforePhotos] = useState({ odometer: false, fuel: false, damage: false });
  const [addons, setAddons] = useState<{ name: string; price: number }[]>([]);
  const [partsUsed, setPartsUsed] = useState<{ name: string; qty: number }[]>([]);
  const [endOtpVerified, setEndOtpVerified] = useState(false);
  const [keyHandoverConfirmed, setKeyHandoverConfirmed] = useState(false);

  const simulateApprovals = () => {
    setInspectionItems((prev) =>
      prev.map((item) => {
        if (item.cost === 0) return { ...item, approval: "approved" as ApprovalStatus };
        if (item.status === "urgent") return { ...item, approval: "approved" as ApprovalStatus };
        if (item.status === "attention" && item.cost > 500) return { ...item, approval: "rejected" as ApprovalStatus };
        return { ...item, approval: "approved" as ApprovalStatus };
      })
    );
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
            <small>RATING</small>
            <strong>4.8 ★</strong>
            <span>Last 30 days</span>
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
          <button onClick={() => setStep("jobs")}>View all</button>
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
                <strong>Linking Road, Bandra West</strong>
                <small>3.2 km · ~12 min</small>
              </span>
            </div>
            <div className="job-pay">
              <span>Est. 90 min</span>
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
        <MobileHeader title="My jobs" back={() => setStep("dashboard")} />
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
            {
              id: "SAT-240619",
              customer: "Arjun Khanna",
              service: "Standard Servicing",
              vehicle: "Hyundai Creta",
              reg: "MH 02 FP 4871",
              area: "Bandra",
              time: "10:00 AM",
              inspection: false,
            },
            {
              id: "SAT-240621",
              customer: "Riya Shah",
              service: "Advance Servicing",
              vehicle: "Honda City",
              reg: "MH 43 BN 6082",
              area: "Andheri",
              time: "11:30 AM",
              inspection: true,
            },
            {
              id: "SAT-240624",
              customer: "Karan Patel",
              service: "Standard Servicing",
              vehicle: "Tata Nexon",
              reg: "MH 46 CQ 7314",
              area: "Juhu",
              time: "2:00 PM",
              inspection: false,
            },
            {
              id: "SAT-240627",
              customer: "Ananya Desai",
              service: "Advance Servicing",
              vehicle: "Kia Seltos",
              reg: "MH 01 EL 8820",
              area: "Worli",
              time: "4:30 PM",
              inspection: true,
            },
          ]
            .slice(0, jobTab === "New Requests" ? 2 : jobTab === "Cancelled" ? 1 : 3)
            .map((job) => (
              <button className="worker-job-list-card" key={job.id} onClick={() => setStep("job")}>
                <div>
                  <span>{jobTab.toUpperCase()}</span>
                  <small>{job.id}</small>
                </div>
                <h2>{job.service}</h2>
                <p>
                  {job.customer} · {job.vehicle}
                </p>
                <small>{job.reg}</small>
                {job.inspection && (jobTab === "In Progress" || jobTab === "Completed") && (
                  <div className="job-inspection-tag">
                    <ClipboardCheck size={11} />
                    Inspection submitted
                  </div>
                )}
                <div className="job-list-meta">
                  <span>
                    <MapPin size={13} /> {job.area}
                  </span>
                  <span>
                    <Clock3 size={13} /> Today, {job.time}
                  </span>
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

          <div className="detail-section">
            <h3>Customer details</h3>
            <div className="detail-info-grid">
              <div>
                <small>Phone</small>
                <strong>+91 98765 43210</strong>
              </div>
              <div>
                <small>Total bookings</small>
                <strong>8 services</strong>
              </div>
              <div>
                <small>Member since</small>
                <strong>Jan 2024</strong>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Vehicle details</h3>
            <div className="detail-info-grid">
              <div>
                <small>Vehicle</small>
                <strong>Hyundai Creta</strong>
              </div>
              <div>
                <small>Registration</small>
                <strong>MH 02 FP 4871</strong>
              </div>
              <div>
                <small>Fuel type</small>
                <strong>Petrol</strong>
              </div>
              <div>
                <small>Category</small>
                <strong>SUV</strong>
              </div>
            </div>
          </div>

          <div className="detail-block">
            <MapPin size={18} />
            <span>
              <strong>Turner Road, Bandra West</strong>
              <p>Basement B2 · Bay 48 · Bandra, Mumbai</p>
            </span>
          </div>
          <div className="detail-section">
            <h3>On-site contact</h3>
            <div className="detail-info-grid">
              <div>
                <small>Contact</small>
                <strong>Ravi (Watchman)</strong>
              </div>
              <div>
                <small>Phone</small>
                <strong>+91 98765 00000</strong>
              </div>
              <div>
                <small>Key handover</small>
                <strong>Keys with watchman at gate 3</strong>
              </div>
              <div>
                <small>Building access</small>
                <strong>Basement B2, slot 14</strong>
              </div>
            </div>
          </div>

          {!tripStarted ? (
            <button className="navigation-button trip-start" onClick={() => setTripStarted(true)}>
              <Navigation size={17} /> Start trip · Share location <span>3.2 km</span>
            </button>
          ) : (
            <div className="trip-active-banner">
              <Navigation size={16} />
              <div>
                <strong>Trip in progress</strong>
                <small>Location sharing active · ETA 12 min</small>
              </div>
            </div>
          )}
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
        </div>
        <div className="dual-action">
          <button onClick={() => setStep("dashboard")}>Reject</button>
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
            <div>Inspect</div>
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

          <h3 className="block-title" style={{ marginTop: 16 }}>Camera connection status</h3>
          <div className={cx("camera-connection-card", cameraStatus)}>
            {cameraStatus === "connected" ? (
              <>
                <Wifi size={18} />
                <div>
                  <strong>Camera connected</strong>
                  <small>SPK-C392 · 5G · Signal strong</small>
                </div>
                <CheckCircle2 size={17} />
              </>
            ) : cameraStatus === "testing" ? (
              <>
                <RefreshCw size={18} className="spin" />
                <div>
                  <strong>Testing connection…</strong>
                  <small>Establishing live link to server</small>
                </div>
              </>
            ) : (
              <>
                <WifiOff size={18} />
                <div>
                  <strong>Connection failed</strong>
                  <small>Camera could not reach Sparkle servers</small>
                </div>
                <button
                  className="text-button"
                  onClick={() => {
                    setCameraStatus("testing");
                    setTimeout(() => setCameraStatus("connected"), 1200);
                  }}
                >
                  Retry
                </button>
              </>
            )}
          </div>
          <div className="camera-toggle-row">
            <button
              className={cx(cameraStatus === "connected" && "active")}
              onClick={() => setCameraStatus("connected")}
            >
              Connected
            </button>
            <button onClick={() => setCameraStatus("testing")}>Test</button>
            <button onClick={() => setCameraStatus("failed")}>Simulate fail</button>
          </div>

          <div className="privacy-warning">
            <Camera size={18} />
            <p>
              <strong>Recording indicator must remain visible.</strong> Pause and report if the
              camera cannot operate safely.
            </p>
          </div>

          <h3 className="block-title" style={{ marginTop: 16 }}>Before-service photos</h3>
          <div className="before-photos-grid">
            <button className={cx("photo-capture-card", beforePhotos.odometer && "captured")} onClick={() => setBeforePhotos((p) => ({ ...p, odometer: !p.odometer }))}>
              <Gauge size={20} />
              <strong>Odometer</strong>
              <small>{beforePhotos.odometer ? "Captured" : "Tap to capture"}</small>
              {beforePhotos.odometer && <CheckCircle2 size={16} />}
            </button>
            <button className={cx("photo-capture-card", beforePhotos.fuel && "captured")} onClick={() => setBeforePhotos((p) => ({ ...p, fuel: !p.fuel }))}>
              <Gauge size={20} />
              <strong>Fuel level</strong>
              <small>{beforePhotos.fuel ? "Captured" : "Tap to capture"}</small>
              {beforePhotos.fuel && <CheckCircle2 size={16} />}
            </button>
            <button className={cx("photo-capture-card", beforePhotos.damage && "captured")} onClick={() => setBeforePhotos((p) => ({ ...p, damage: !p.damage }))}>
              <Camera size={20} />
              <strong>Existing damage</strong>
              <small>{beforePhotos.damage ? "Captured" : "Tap to capture"}</small>
              {beforePhotos.damage && <CheckCircle2 size={16} />}
            </button>
          </div>
        </div>
        <div className="sticky-action">
          <PrimaryButton
            onClick={() => {
              setInspectionItems(demoInspectionItems.map((item) => ({ ...item })));
              setStep("inspect");
            }}
            disabled={!checks.every(Boolean) || cameraStatus !== "connected" || !beforePhotos.odometer || !beforePhotos.fuel || !beforePhotos.damage}
          >
            <ClipboardCheck size={16} /> Begin vehicle inspection
          </PrimaryButton>
        </div>
      </div>
    ) : step === "inspect" ? (
      <div className="mobile-screen">
        <MobileHeader title="Vehicle inspection" back={() => setStep("verify")} />
        <div className="screen-body inspect-body">
          <div className="worker-stepper">
            <span className="done">
              <Check size={12} />
            </span>
            <i />
            <span className="done">
              <Check size={12} />
            </span>
            <i />
            <span className="active">3</span>
            <div>Arrived</div>
            <div>Verify</div>
            <div>Inspect</div>
          </div>
          <div className="screen-heading">
            <span className="eyebrow">INSPECTION IN PROGRESS</span>
            <h1>Vehicle health check</h1>
            <p>Inspect each component and record your findings.</p>
          </div>

          <div className="inspection-summary-bar">
            <span>
              <strong>{inspectionItems.length}</strong> items
            </span>
            <span className="urgent">
              <strong>{inspectionItems.filter((i) => i.status === "urgent").length}</strong> urgent
            </span>
            <span className="attention">
              <strong>{inspectionItems.filter((i) => i.status === "attention").length}</strong> attention
            </span>
            <span className="good">
              <strong>{inspectionItems.filter((i) => i.status === "good").length}</strong> good
            </span>
          </div>

          <div className="inspection-items-list">
            {inspectionItems.map((item, idx) => (
              <div className="inspection-item-card" key={item.id}>
                <div className="inspection-item-header">
                  <div>
                    <strong>{item.name}</strong>
                    <StatusBadge status={item.status} />
                  </div>
                  {item.hasPhoto && (
                    <span className="photo-indicator">
                      <Image size={12} /> Photo
                    </span>
                  )}
                </div>
                <p className="inspection-item-desc">{item.description}</p>
                <div className="inspection-item-status-row">
                  <small>Status:</small>
                  {(["good", "attention", "urgent"] as InspectionStatus[]).map((s) => (
                    <button
                      key={s}
                      className={cx("status-toggle", item.status === s && s)}
                      onClick={() =>
                        setInspectionItems((prev) =>
                          prev.map((p, i) => (i === idx ? { ...p, status: s } : p))
                        )
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <div className="inspection-item-rec">
                  <FileText size={13} />
                  <span>{item.recommendation}</span>
                </div>
                {item.cost > 0 && (
                  <div className="inspection-item-cost">
                    <small>Estimated cost</small>
                    <strong>₹{item.cost.toLocaleString("en-IN")}</strong>
                  </div>
                )}
                {!item.hasPhoto && (
                  <button
                    className="add-photo-button"
                    onClick={() =>
                      setInspectionItems((prev) =>
                        prev.map((p, i) => (i === idx ? { ...p, hasPhoto: true } : p))
                      )
                    }
                  >
                    <Camera size={13} /> Add photo
                  </button>
                )}
              </div>
            ))}
          </div>

          {addingFinding ? (
            <div className="new-finding-form">
              <div className="new-finding-header">
                <strong>Add new finding</strong>
                <button onClick={() => setAddingFinding(false)}>
                  <X size={15} />
                </button>
              </div>
              <div className="form-field">
                <label>Component name</label>
                <input
                  value={newFinding.name}
                  onChange={(e) => setNewFinding({ ...newFinding, name: e.target.value })}
                  placeholder="e.g. Spark plugs"
                />
              </div>
              <div className="form-field">
                <label>Description</label>
                <input
                  value={newFinding.description}
                  onChange={(e) => setNewFinding({ ...newFinding, description: e.target.value })}
                  placeholder="Describe the issue"
                />
              </div>
              <div className="form-field">
                <label>Estimated cost (₹)</label>
                <input
                  type="number"
                  value={newFinding.cost}
                  onChange={(e) => setNewFinding({ ...newFinding, cost: e.target.value })}
                  placeholder="0"
                />
              </div>
              <PrimaryButton
                onClick={() => {
                  if (newFinding.name) {
                    setInspectionItems((prev) => [
                      ...prev,
                      {
                        id: `insp-new-${Date.now()}`,
                        name: newFinding.name,
                        status: "attention" as InspectionStatus,
                        description: newFinding.description || "Finding requires review",
                        hasPhoto: false,
                        recommendation: "Review and repair as needed",
                        cost: Number(newFinding.cost) || 0,
                        approval: "pending" as ApprovalStatus,
                      },
                    ]);
                    setNewFinding({ name: "", description: "", cost: "" });
                    setAddingFinding(false);
                  }
                }}
              >
                Save finding
              </PrimaryButton>
            </div>
          ) : (
            <button className="add-finding-button" onClick={() => setAddingFinding(true)}>
              <Plus size={16} /> Add new finding
            </button>
          )}
        </div>
        <div className="sticky-action">
          <PrimaryButton onClick={() => setStep("estimate")}>
            <Send size={15} /> Submit inspection report
          </PrimaryButton>
        </div>
      </div>
    ) : step === "estimate" ? (
      <div className="mobile-screen">
        <MobileHeader title="Estimate" back={() => setStep("inspect")} />
        <div className="screen-body estimate-body">
          <div className="screen-heading">
            <span className="eyebrow">INSPECTION COMPLETE</span>
            <h1>{estimateSubmitted ? "Waiting for customer" : "Review estimate"}</h1>
            <p>
              {estimateSubmitted
                ? "The customer is reviewing your inspection findings and estimate."
                : "Review the itemised estimate before sending to the customer."}
            </p>
          </div>

          {estimateSubmitted ? (
            <div className="waiting-state">
              <div className="waiting-animation">
                <RefreshCw size={28} className="spin" />
              </div>
              <strong>Estimate sent to customer</strong>
              <p>
                {inspectionItems.filter((i) => i.cost > 0).length} items totalling ₹
                {inspectionItems
                  .reduce((sum, i) => sum + i.cost, 0)
                  .toLocaleString("en-IN")}{" "}
                awaiting approval.
              </p>
              <div className="waiting-items">
                {inspectionItems
                  .filter((i) => i.cost > 0)
                  .map((item) => (
                    <div key={item.id} className="waiting-item-row">
                      <span>{item.name}</span>
                      <strong>₹{item.cost.toLocaleString("en-IN")}</strong>
                    </div>
                  ))}
              </div>
              <PrimaryButton
                onClick={() => {
                  simulateApprovals();
                  setStep("approval");
                }}
              >
                Simulate customer response <ArrowRight size={15} />
              </PrimaryButton>
            </div>
          ) : (
            <>
              <div className="estimate-items">
                {inspectionItems.map((item) => (
                  <div
                    className={cx("estimate-item-row", item.cost === 0 && "no-cost")}
                    key={item.id}
                  >
                    <div className="estimate-item-info">
                      <StatusBadge status={item.status} />
                      <strong>{item.name}</strong>
                      <p>{item.recommendation}</p>
                    </div>
                    <div className="estimate-item-price">
                      {item.cost > 0 ? (
                        <strong>₹{item.cost.toLocaleString("en-IN")}</strong>
                      ) : (
                        <span className="no-charge">No charge</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="estimate-total">
                <div>
                  <span>Items requiring work</span>
                  <strong>{inspectionItems.filter((i) => i.cost > 0).length}</strong>
                </div>
                <div>
                  <span>Items within spec</span>
                  <strong>{inspectionItems.filter((i) => i.cost === 0).length}</strong>
                </div>
                <hr />
                <div className="total-row">
                  <span>Total estimate</span>
                  <strong>
                    ₹
                    {inspectionItems
                      .reduce((sum, i) => sum + i.cost, 0)
                      .toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>
              <div className="sticky-action">
                <PrimaryButton onClick={() => setEstimateSubmitted(true)}>
                  <Send size={15} /> Send estimate to customer
                </PrimaryButton>
              </div>
            </>
          )}
        </div>
      </div>
    ) : step === "approval" ? (
      <div className="mobile-screen">
        <MobileHeader
          title="Approval status"
          back={() => setStep("estimate")}
        />
        <div className="screen-body approval-body">
          <div className="screen-heading">
            <span className="eyebrow">CUSTOMER RESPONDED</span>
            <h1>Approval status</h1>
            <p>The customer has reviewed the estimate. Continue with approved items only.</p>
          </div>

          <div className="approval-summary-strip">
            <div className="approved">
              <CheckCircle2 size={15} />
              <strong>{inspectionItems.filter((i) => i.approval === "approved").length}</strong>
              <small>Approved</small>
            </div>
            <div className="rejected">
              <X size={15} />
              <strong>{inspectionItems.filter((i) => i.approval === "rejected").length}</strong>
              <small>Rejected</small>
            </div>
            <div className="pending">
              <Clock3 size={15} />
              <strong>{inspectionItems.filter((i) => i.approval === "pending").length}</strong>
              <small>Pending</small>
            </div>
          </div>

          <div className="approval-items-list">
            {inspectionItems.map((item) => (
              <div className={cx("approval-item-card", item.approval)} key={item.id}>
                <div className="approval-item-header">
                  <strong>{item.name}</strong>
                  <ApprovalBadge approval={item.approval} />
                </div>
                <p>{item.recommendation}</p>
                <div className="approval-item-footer">
                  {item.cost > 0 ? (
                    <strong>₹{item.cost.toLocaleString("en-IN")}</strong>
                  ) : (
                    <span>No charge</span>
                  )}
                  <StatusBadge status={item.status} />
                </div>
              </div>
            ))}
          </div>

          <div className="approved-total">
            <span>Approved total</span>
            <strong>
              ₹
              {inspectionItems
                .filter((i) => i.approval === "approved")
                .reduce((sum, i) => sum + i.cost, 0)
                .toLocaleString("en-IN")}
            </strong>
          </div>

          {inspectionItems.some((i) => i.approval === "rejected") && (
            <div className="state-banner warning">
              <AlertCircle size={17} />
              <span>
                <strong>
                  {inspectionItems.filter((i) => i.approval === "rejected").length} item
                  {inspectionItems.filter((i) => i.approval === "rejected").length > 1 ? "s" : ""}{" "}
                  rejected
                </strong>
                <small>Do not proceed with rejected items. Customer has been informed.</small>
              </span>
            </div>
          )}
        </div>
        <div className="sticky-action">
          <PrimaryButton
            onClick={() => {
              setTasks([true, true, false, false, false, false, false, false]);
              setStep("session");
            }}
          >
            <Radio size={16} /> Start approved service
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
        <div className="session-addon-section">
          <h3>Add-ons raised during service</h3>
          {addons.map((a, i) => (
            <div className="addon-row" key={i}>
              <span>{a.name}</span>
              <strong>₹{a.price}</strong>
              <button onClick={() => setAddons(addons.filter((_, j) => j !== i))}>
                <X size={13} />
              </button>
            </div>
          ))}
          <button className="add-addon-btn" onClick={() => setAddons([...addons, { name: "Cabin air filter replacement", price: 450 }])}>
            <Plus size={14} /> Raise add-on
          </button>
        </div>
        <div className="session-addon-section">
          <h3>Parts used</h3>
          {partsUsed.map((p, i) => (
            <div className="addon-row" key={i}>
              <span>{p.name} × {p.qty}</span>
              <button onClick={() => setPartsUsed(partsUsed.filter((_, j) => j !== i))}>
                <X size={13} />
              </button>
            </div>
          ))}
          <button className="add-addon-btn" onClick={() => setPartsUsed([...partsUsed, { name: "Oil filter", qty: 1 }])}>
            <Plus size={14} /> Log part used
          </button>
        </div>
        <button className="issue-button">
          <AlertCircle size={17} /> Report an issue
        </button>
        <div className="sticky-action">
          <PrimaryButton onClick={() => setStep("complete")} disabled={!tasks.every(Boolean)}>
            <CheckCircle2 size={16} />{" "}
            {tasks.every(Boolean)
              ? "Complete service"
              : `Complete ${tasks.filter((task) => !task).length} mandatory tasks`}
          </PrimaryButton>
        </div>
      </div>
    ) : step === "complete" ? (
      <div className="mobile-screen">
        <MobileHeader
          title="Job completion"
          back={completionState === "review" ? () => setStep("session") : undefined}
        />
        <div className="screen-body complete-body">
          {completionState === "submitted" ? (
            <div className="completion-success">
              <div className="success-ring">
                <Check size={28} />
              </div>
              <h1>Job completed</h1>
              <p>Report submitted and evidence uploaded. Great work, Rahul!</p>
              <div className="completion-summary-card">
                <div>
                  <small>SERVICE</small>
                  <strong>Standard Servicing</strong>
                </div>
                <div>
                  <small>VEHICLE</small>
                  <strong>Hyundai Creta · MH 02 FP 4871</strong>
                </div>
                <div>
                  <small>CUSTOMER</small>
                  <strong>Arjun Khanna</strong>
                </div>
                <div>
                  <small>DURATION</small>
                  <strong>1h 34m</strong>
                </div>
              </div>
              <PrimaryButton onClick={() => {
                setCompletionState("review");
                setEstimateSubmitted(false);
                setStep("dashboard");
              }}>
                Back to dashboard <ArrowRight size={15} />
              </PrimaryButton>
            </div>
          ) : (
            <>
              <div className="screen-heading">
                <span className="eyebrow">ALL TASKS COMPLETED</span>
                <h1>Finalise and submit</h1>
                <p>Review the completed checklist, upload evidence and submit your report.</p>
              </div>

              <h3 className="block-title">Completed checklist</h3>
              <div className="completed-checklist">
                {[
                  "Pre-service vehicle inspection",
                  "Rinse vehicle",
                  "Apply pH-neutral foam",
                  "Clean exterior panels",
                  "Clean windows",
                  "Clean wheels and tyres",
                  "Hand dry vehicle",
                  "Final quality inspection",
                ].map((item) => (
                  <div className="completed-check-item" key={item}>
                    <span>
                      <Check size={12} />
                    </span>
                    <strong>{item}</strong>
                  </div>
                ))}
              </div>

              <h3 className="block-title">Job summary</h3>
              <div className="job-summary-grid">
                <div>
                  <small>Service</small>
                  <strong>Standard Servicing</strong>
                </div>
                <div>
                  <small>Vehicle</small>
                  <strong>Hyundai Creta</strong>
                </div>
                <div>
                  <small>Customer</small>
                  <strong>Arjun Khanna</strong>
                </div>
                <div>
                  <small>Duration</small>
                  <strong>1h 34m</strong>
                </div>
                <div>
                  <small>Tasks completed</small>
                  <strong>8 / 8</strong>
                </div>
                <div>
                  <small>Camera uptime</small>
                  <strong>1h 21m</strong>
                </div>
              </div>

              {inspectionItems.some((i) => i.approval === "approved" && i.cost > 0) && (
                <>
                  <h3 className="block-title">Approved additional work</h3>
                  <div className="approved-work-list">
                    {inspectionItems
                      .filter((i) => i.approval === "approved" && i.cost > 0)
                      .map((item) => (
                        <div key={item.id} className="approved-work-row">
                          <CheckCircle2 size={14} />
                          <span>{item.name}</span>
                          <strong>₹{item.cost.toLocaleString("en-IN")}</strong>
                        </div>
                      ))}
                  </div>
                </>
              )}

              <h3 className="block-title">End-of-service OTP</h3>
              <div className={cx("end-otp-card", endOtpVerified && "verified")}>
                <ShieldCheck size={20} />
                <div>
                  <strong>{endOtpVerified ? "OTP verified by customer" : "Verify completion OTP"}</strong>
                  <small>{endOtpVerified ? "Customer confirmed service completion" : "Ask the customer for the 4-digit completion code"}</small>
                </div>
                {!endOtpVerified ? (
                  <button className="text-button" onClick={() => setEndOtpVerified(true)}>Verify</button>
                ) : (
                  <CheckCircle2 size={18} />
                )}
              </div>

              <h3 className="block-title">Key handover</h3>
              <div className={cx("end-otp-card", keyHandoverConfirmed && "verified")}>
                <ShieldCheck size={20} />
                <div>
                  <strong>{keyHandoverConfirmed ? "Keys returned to customer" : "Confirm key handover"}</strong>
                  <small>{keyHandoverConfirmed ? "Handover confirmed" : "Return keys to the customer or on-site contact"}</small>
                </div>
                {!keyHandoverConfirmed ? (
                  <button className="text-button" onClick={() => setKeyHandoverConfirmed(true)}>Confirm</button>
                ) : (
                  <CheckCircle2 size={18} />
                )}
              </div>

              <h3 className="block-title">Upload evidence</h3>
              <div className="evidence-upload-area">
                <Upload size={22} />
                <strong>Upload service evidence</strong>
                <p>Photos, timestamps and checklists are automatically captured.</p>
                <button onClick={() => {}}>
                  <Camera size={13} /> Capture final photo
                </button>
              </div>

            </>
          )}
        </div>
        {completionState !== "submitted" && (
          <div className="sticky-action">
            <PrimaryButton
              onClick={() => {
                if (completionState === "review") {
                  setCompletionState("uploading");
                  setTimeout(() => setCompletionState("submitted"), 1000);
                }
              }}
              disabled={completionState === "uploading" || !endOtpVerified || !keyHandoverConfirmed}
            >
              {completionState === "uploading" ? (
                <>
                  <RefreshCw size={15} className="spin" /> Uploading evidence…
                </>
              ) : (
                <>
                  <Send size={15} /> Submit final report
                </>
              )}
            </PrimaryButton>
          </div>
        )}
      </div>
    ) : (
      <div className="mobile-screen with-nav">
        <MobileHeader title="Profile" back={() => setStep("dashboard")} />
        <div className="wp-scroll">
          {/* Profile Header */}
          <div className="wp-hero">
            <div className="wp-hero-row">
              <div className="avatar wp-avatar">RM</div>
              <div className="wp-hero-info">
                <h1>Rahul More</h1>
                <p>SPK-1842</p>
              </div>
              <span className="wp-verified-badge">
                <BadgeCheck size={12} /> Verified
              </span>
            </div>
          </div>

          {/* Performance */}
          <div className="wp-stats">
            <div className="wp-stat-card">
              <div className="wp-stat-icon rating"><Star size={14} /></div>
              <strong>4.8</strong>
              <small>Rating</small>
            </div>
            <div className="wp-stat-card">
              <div className="wp-stat-icon jobs"><ClipboardCheck size={14} /></div>
              <strong>862</strong>
              <small>Jobs completed</small>
            </div>
            <div className="wp-stat-card">
              <div className="wp-stat-icon attendance"><CheckCircle2 size={14} /></div>
              <strong>98%</strong>
              <small>Attendance</small>
            </div>
          </div>

          {/* Work Information */}
          <div className="wp-section">
            <span className="wp-section-label">Work</span>
            <div className="wp-nav-group">
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><Clock3 size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Availability</strong>
                  <small>Currently available</small>
                </div>
                <span className="wp-status-dot on" />
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><MapPin size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Service areas</strong>
                  <small>Bandra, Andheri, Juhu, Worli</small>
                </div>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row last">
                <div className="wp-nav-icon"><Zap size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Skills</strong>
                  <small>Standard & advance servicing</small>
                </div>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Training & Documents */}
          <div className="wp-section">
            <span className="wp-section-label">Training & verification</span>
            <div className="wp-nav-group">
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><ShieldCheck size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Training & guidelines</strong>
                  <small>6 of 6 modules completed</small>
                </div>
                <span className="wp-badge green">Complete</span>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row last">
                <div className="wp-nav-icon"><FileText size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Documents</strong>
                  <small>Aadhaar, licence, police verification</small>
                </div>
                <span className="wp-badge green">Verified</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Camera & Device */}
          <div className="wp-section">
            <span className="wp-section-label">Camera & device</span>
            <div className="wp-device-card">
              <div className="wp-device-row">
                <div className="wp-nav-icon"><Camera size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Sparkle Bodycam v2</strong>
                  <small>Assigned device · SN 4821-B</small>
                </div>
              </div>
              <div className="wp-device-status">
                <div className="wp-device-item">
                  <Wifi size={12} />
                  <span>Connected</span>
                </div>
                <div className="wp-device-item">
                  <Zap size={12} />
                  <span>Battery 84%</span>
                </div>
                <div className="wp-device-item ready">
                  <CheckCircle2 size={12} />
                  <span>Ready</span>
                </div>
              </div>
              <small className="wp-device-note">Prototype data. Device status is simulated.</small>
            </div>
          </div>

          {/* Account */}
          <div className="wp-section">
            <span className="wp-section-label">Account</span>
            <div className="wp-nav-group">
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><UserRound size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Personal information</strong>
                  <small>Name, address, emergency contact</small>
                </div>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><Phone size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Contact details</strong>
                  <small>+91 98765 43210</small>
                </div>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><Bell size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Notifications</strong>
                  <small>Job requests and payout alerts</small>
                </div>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row">
                <div className="wp-nav-icon"><Headphones size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Help & support</strong>
                  <small>Operations helpline</small>
                </div>
                <ChevronRight size={15} />
              </button>
              <button className="wp-nav-row last wp-logout">
                <div className="wp-nav-icon logout"><X size={16} /></div>
                <div className="wp-nav-text">
                  <strong>Log out</strong>
                </div>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
          <div style={{ height: 80 }} />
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
