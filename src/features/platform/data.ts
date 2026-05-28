import {
  AssistantMessage,
  ChallanRecord,
  DriverRecord,
  NotificationItem,
  RewardRecord,
  SettingsData,
  StateRule,
} from "./types";

export const navSections = [
  { id: "driver", label: "Driver App" },
  { id: "government", label: "Government Control Center" },
] as const;

export const stateRules: StateRule[] = [
  {
    id: "mh",
    state: "Maharashtra",
    speedBand: "100 km/h on express corridors, 80 km/h urban transitions",
    permitRule: "Commercial permit verification on interstate freight routes",
    pollutionRule: "PUC checks intensified near Pune and Mumbai boundaries",
    note: "Welcome to Maharashtra. New speed enforcement corridor detected.",
    severity: "critical",
  },
  {
    id: "ka",
    state: "Karnataka",
    speedBand: "80 km/h in city belts, 100 km/h on select highways",
    permitRule: "Border freight documentation checks active",
    pollutionRule: "Low-emission watch in core Bangalore wards",
    note: "Bangalore urban risk zone ahead. Tighten lane discipline.",
    severity: "watch",
  },
  {
    id: "dl",
    state: "Delhi NCR",
    speedBand: "50 km/h city bands, strict camera-based speed enforcement",
    permitRule: "Sensitive route restrictions in peak policy windows",
    pollutionRule: "GRAP-linked restrictions can activate in poor AQI windows",
    note: "Delhi pollution protocol active. Avoid prolonged idling.",
    severity: "critical",
  },
  {
    id: "tn",
    state: "Tamil Nadu",
    speedBand: "90 km/h on arterial highways, school-zone penalties enforced",
    permitRule: "Night permit controls active for heavy commercial vehicles",
    pollutionRule: "Industrial emission checkpoints active",
    note: "Chennai boundary crossed. School zone caution in 2.1 km.",
    severity: "watch",
  },
];

export const drivers: DriverRecord[] = [
  {
    id: "drv-1",
    name: "Suresh Kumar",
    vehicleNo: "KA-01-AB-1234",
    route: "Bengaluru -> Pune",
    state: "Maharashtra",
    score: 94,
    violations: 0,
    riskBand: "low",
    lastSeen: "27 May 2026, 09:41 IST",
  },
  {
    id: "drv-2",
    name: "Priya Mehta",
    vehicleNo: "MH-04-XY-5678",
    route: "Mumbai -> Nagpur",
    state: "Maharashtra",
    score: 87,
    violations: 1,
    riskBand: "moderate",
    lastSeen: "27 May 2026, 09:35 IST",
  },
  {
    id: "drv-3",
    name: "Anil Sharma",
    vehicleNo: "DL-7C-EF-3456",
    route: "Delhi -> Jaipur",
    state: "Rajasthan",
    score: 71,
    violations: 3,
    riskBand: "high",
    lastSeen: "27 May 2026, 09:29 IST",
  },
  {
    id: "drv-4",
    name: "Deepa Nair",
    vehicleNo: "TN-09-CD-9012",
    route: "Chennai -> Coimbatore",
    state: "Tamil Nadu",
    score: 96,
    violations: 0,
    riskBand: "low",
    lastSeen: "27 May 2026, 09:33 IST",
  },
  {
    id: "drv-5",
    name: "Rohan Verma",
    vehicleNo: "RJ-14-PQ-8877",
    route: "Jaipur -> Udaipur",
    state: "Rajasthan",
    score: 82,
    violations: 2,
    riskBand: "moderate",
    lastSeen: "27 May 2026, 09:26 IST",
  },
];

export const challans: ChallanRecord[] = [
  {
    id: "CHL-2026-1172",
    issuedAt: "26 May 2026, 18:22 IST",
    city: "Mumbai",
    state: "Maharashtra",
    reason: "Overspeeding near Eastern Freeway camera cluster",
    amount: 2000,
    status: "pending",
  },
  {
    id: "CHL-2026-1170",
    issuedAt: "25 May 2026, 07:51 IST",
    city: "Delhi",
    state: "Delhi NCR",
    reason: "Seatbelt non-compliance detected by AI camera",
    amount: 1000,
    status: "paid",
  },
  {
    id: "CHL-2026-1164",
    issuedAt: "23 May 2026, 22:04 IST",
    city: "Bengaluru",
    state: "Karnataka",
    reason: "Lane discipline violation on urban expressway",
    amount: 1500,
    status: "overdue",
  },
  {
    id: "CHL-2026-1159",
    issuedAt: "21 May 2026, 16:18 IST",
    city: "Chennai",
    state: "Tamil Nadu",
    reason: "PUC expired during emissions checkpoint",
    amount: 2500,
    status: "pending",
  },
];

export const rewards: RewardRecord[] = [
  {
    id: "rew-1",
    title: "Zero Challan Week",
    points: 1200,
    category: "badge",
    unlockedAt: "24 May 2026",
  },
  {
    id: "rew-2",
    title: "Fuel Cashback Boost",
    points: 840,
    category: "cashback",
    unlockedAt: "25 May 2026",
  },
  {
    id: "rew-3",
    title: "Insurance Discount Tier",
    points: 600,
    category: "discount",
    unlockedAt: "20 May 2026",
  },
];

export const notifications: NotificationItem[] = [
  {
    id: "n-1",
    type: "warning",
    title: "State Boundary Alert",
    body: "Maharashtra enforcement corridor active. Speed band adjusted to 80 km/h.",
    timestamp: "27 May 2026, 09:41 IST",
    read: false,
  },
  {
    id: "n-2",
    type: "success",
    title: "Insurance Risk Improved",
    body: "Behavior profile moved to preferred premium band with 94.1% confidence.",
    timestamp: "27 May 2026, 09:35 IST",
    read: false,
  },
  {
    id: "n-3",
    type: "critical",
    title: "Overdue Challan",
    body: "CHL-2026-1164 is overdue and may attract additional penalty.",
    timestamp: "27 May 2026, 08:52 IST",
    read: false,
  },
  {
    id: "n-4",
    type: "info",
    title: "Weekly Report Ready",
    body: "Driver coaching report for 20 May - 26 May is available in analytics.",
    timestamp: "27 May 2026, 08:00 IST",
    read: true,
  },
];

export const initialAssistantMessages: AssistantMessage[] = [
  {
    id: "m-1",
    role: "assistant",
    content:
      "I can plan safer routes, check state rules, predict risk impact, and explain insurance outcomes before you start driving.",
    createdAt: "27 May 2026, 09:41 IST",
  },
];

export const defaultSettings: SettingsData = {
  alertsEnabled: true,
  weeklyReport: true,
  aiVoice: true,
  compactDensity: false,
  defaultState: "Maharashtra",
};
