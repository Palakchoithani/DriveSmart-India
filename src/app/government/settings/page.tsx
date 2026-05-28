"use client";

import SettingsView from "@/features/platform/views/SettingsView";
import { defaultSettings } from "@/features/platform/data";
import { useState } from "react";
import { SettingsData } from "@/features/platform/types";

export default function GovernmentSettingsPage() {
  return <GovernmentSettings />;
}

function GovernmentSettings() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  return <SettingsView theme="light" settings={settings} onChange={setSettings} />;
}

