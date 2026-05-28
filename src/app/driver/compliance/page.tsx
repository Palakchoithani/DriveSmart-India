"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import ComplianceView from "@/features/platform/views/ComplianceView";
import { stateRules } from "@/features/platform/data";

export default function DriverCompliancePage() {
  return (
    <DemoProvider>
      <div>
        <ComplianceView theme="light" rules={stateRules} />
      </div>
    </DemoProvider>
  );
}

