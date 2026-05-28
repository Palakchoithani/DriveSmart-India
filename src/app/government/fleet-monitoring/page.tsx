"use client";

import FleetView from "@/features/platform/views/FleetView";
import { drivers } from "@/features/platform/data";

export default function GovernmentFleetMonitoringPage() {
  return <FleetView theme="light" rows={drivers} externalQuery={"government"} />;
}

