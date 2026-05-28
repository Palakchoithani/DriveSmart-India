"use client";

import ComplianceView from "@/features/platform/views/ComplianceView";
import { stateRules } from "@/features/platform/data";

export default function GovernmentInterstateAnalyticsPage() {
  return <ComplianceView theme="light" rules={stateRules} />;
}

