"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import RewardsView from "@/features/platform/views/RewardsView";
import { rewards } from "@/features/platform/data";

export default function DriverRewardsPage() {
  return (
    <DemoProvider>
      <div>
        <RewardsView theme="light" items={rewards} />
      </div>
    </DemoProvider>
  );
}

