"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import EmergencyView from "@/features/platform/views/EmergencyView";

export default function DriverSosPage() {
  return (
    <DemoProvider>
      <div>
        <EmergencyView theme="light" />
      </div>
    </DemoProvider>
  );
}

