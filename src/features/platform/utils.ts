import { ChallanRecord, DriverRecord, RouteSimulationResult } from "./types";

export function classNames(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function sortDrivers(rows: DriverRecord[], sortKey: "score" | "name" | "violations") {
  const cloned = [...rows];

  if (sortKey === "name") {
    return cloned.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (sortKey === "violations") {
    return cloned.sort((a, b) => b.violations - a.violations);
  }

  return cloned.sort((a, b) => b.score - a.score);
}

export function filterDrivers(rows: DriverRecord[], query: string, riskFilter: "all" | "low" | "moderate" | "high") {
  return rows.filter((row) => {
    const queryMatch =
      query.trim().length === 0 ||
      row.name.toLowerCase().includes(query.toLowerCase()) ||
      row.vehicleNo.toLowerCase().includes(query.toLowerCase()) ||
      row.route.toLowerCase().includes(query.toLowerCase());

    const riskMatch = riskFilter === "all" || row.riskBand === riskFilter;

    return queryMatch && riskMatch;
  });
}

export function filterChallans(rows: ChallanRecord[], status: "all" | ChallanRecord["status"], query: string) {
  return rows.filter((row) => {
    const statusMatch = status === "all" || row.status === status;
    const queryMatch =
      query.trim().length === 0 ||
      row.id.toLowerCase().includes(query.toLowerCase()) ||
      row.city.toLowerCase().includes(query.toLowerCase()) ||
      row.reason.toLowerCase().includes(query.toLowerCase());

    return statusMatch && queryMatch;
  });
}

export function simulateRoute(source: string, destination: string): RouteSimulationResult {
  const key = `${source.toLowerCase()}-${destination.toLowerCase()}`;

  if (key.includes("mumbai") && key.includes("goa")) {
    return {
      etaMinutes: 544,
      complianceScoreImpact: 4,
      insuranceImpact: "Premium risk improves by 3.2 points if speed discipline is maintained.",
      events: [
        "Maharashtra border speed band updated to 80 km/h in monitored section.",
        "Heavy rainfall probability after 16:00 IST; braking caution required.",
        "Recommended fatigue break at Chiplun after 2h 30m.",
      ],
    };
  }

  if (key.includes("delhi") && key.includes("jaipur")) {
    return {
      etaMinutes: 308,
      complianceScoreImpact: -2,
      insuranceImpact: "Risk remains moderate; avoid overspeeding near NCR exits.",
      events: [
        "NCR enforcement camera density high in first 40 km.",
        "Rajasthan entry clears pollution protocol checks.",
        "Toll queue likely near Shahjahanpur corridor.",
      ],
    };
  }

  return {
    etaMinutes: 382,
    complianceScoreImpact: 2,
    insuranceImpact: "Stable premium profile with route-aligned driving behavior.",
    events: [
      "No critical violations predicted on baseline route.",
      "One weather caution zone detected in mid-route segment.",
      "AI suggests lane-discipline coaching for high-density intersections.",
    ],
  };
}
