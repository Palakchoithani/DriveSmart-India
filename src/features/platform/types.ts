export type ThemeMode = "light" | "dark";

export type AppSection =
  | "driver"
  | "government"
  | "fleet"
  | "insurance"
  | "prevention"
  | "emergency";

export type StatusTone = "safe" | "watch" | "critical";

export type DriverRecord = {
  id: string;
  name: string;
  vehicleNo: string;
  route: string;
  state: string;
  score: number;
  violations: number;
  riskBand: "low" | "moderate" | "high";
  lastSeen: string;
};

export type ChallanRecord = {
  id: string;
  issuedAt: string;
  city: string;
  state: string;
  reason: string;
  amount: number;
  status: "pending" | "paid" | "overdue";
};

export type StateRule = {
  id: string;
  state: string;
  speedBand: string;
  permitRule: string;
  pollutionRule: string;
  note: string;
  severity: StatusTone;
};

export type RewardRecord = {
  id: string;
  title: string;
  points: number;
  category: "cashback" | "discount" | "badge";
  unlockedAt: string;
};

export type InsurancePrediction = {
  riskScore: number;
  premiumBand: "preferred" | "standard" | "high-risk";
  discountPotential: string;
  confidence: number;
};

export type NotificationItem = {
  id: string;
  type: "info" | "warning" | "critical" | "success";
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
};

export type AssistantMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
  createdAt: string;
};

export type RouteSimulationResult = {
  etaMinutes: number;
  complianceScoreImpact: number;
  insuranceImpact: string;
  events: string[];
};

export type ProfileData = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  preferredLanguage: string;
};

export type SettingsData = {
  alertsEnabled: boolean;
  weeklyReport: boolean;
  aiVoice: boolean;
  compactDensity: boolean;
  defaultState: string;
};
