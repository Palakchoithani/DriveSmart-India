"use client";

import PlatformApp from "@/features/platform/PlatformApp";
import { DemoProvider } from "@/features/platform/providers/DemoProvider";

export default function DriveSmartPlatform() {
  return (
    <DemoProvider>
      <PlatformApp />
    </DemoProvider>
  );
}
