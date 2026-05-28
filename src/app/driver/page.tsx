"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import DashboardView from "@/features/platform/views/DashboardView";

export default function DriverRootPage() {
  return (
    <DemoProvider>
      <div>
        <DashboardView theme="light" />
      </div>
    </DemoProvider>
  );
}

