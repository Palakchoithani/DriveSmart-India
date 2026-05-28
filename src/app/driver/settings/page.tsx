"use client";

import { DemoProvider } from "@/features/platform/providers/DemoProvider";
import SettingsView from "@/features/platform/views/SettingsView";
import { defaultSettings } from "@/features/platform/data";
import { useState } from "react";
import { SettingsData } from "@/features/platform/types";

export default function DriverSettingsPage() {
  return (
    <DemoProvider>
      <DriverSettings />
    </DemoProvider>
  );
}

function DriverSettings() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  return (
    <SettingsView theme="light" settings={settings} onChange={setSettings} />
  );
}

