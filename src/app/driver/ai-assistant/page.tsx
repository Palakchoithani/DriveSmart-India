"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import PreventionEngineView from "@/features/platform/views/PreventionEngineView";

export default function DriverAiAssistantPage() {
  return (
    <DemoProvider>
      <div>
        <PreventionEngineView theme="light" />
      </div>
    </DemoProvider>
  );
}

