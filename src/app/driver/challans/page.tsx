"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import ChallanView from "@/features/platform/views/ChallanView";
import { challans } from "@/features/platform/data";

export default function DriverChallansPage() {
  return (
    <DemoProvider>
      <div>
        <ChallanView theme="light" rows={challans} />
      </div>
    </DemoProvider>
  );
}

