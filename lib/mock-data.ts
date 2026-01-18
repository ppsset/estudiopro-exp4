import { addDays, subDays } from "date-fns";

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  standard: "NFPA" | "IEC" | "BS";
  category: string;
  region?: string;
  imageUrl?: string;
  publishedAt: string;
  savedCount: number;
};

export const newsItems: NewsItem[] = [
  {
    id: "nfpa-arc-flash",
    title: "NFPA 70E update highlights arc flash labeling workflows",
    summary:
      "Guidance focuses on consistent field labeling, work permits, and PPE selection tables for energized work.",
    source: "NFPA Journal",
    sourceUrl: "https://www.nfpa.org/",
    standard: "NFPA",
    category: "Protection",
    region: "North America",
    imageUrl:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
    publishedAt: subDays(new Date(), 1).toISOString(),
    savedCount: 128,
  },
  {
    id: "iec-voltage-drop",
    title: "IEC guidance on voltage drop limits in LV installations",
    summary:
      "A concise table compares recommended voltage drop limits for lighting and power circuits.",
    source: "IEC Insight",
    sourceUrl: "https://www.iec.ch/",
    standard: "IEC",
    category: "Cables",
    region: "Europe",
    imageUrl:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=80",
    publishedAt: subDays(new Date(), 3).toISOString(),
    savedCount: 96,
  },
  {
    id: "bs-coordination",
    title: "BS 7671 coordination checklist for protective devices",
    summary:
      "Checklist aligns selectivity targets with fault levels and equipment withstand ratings.",
    source: "IET Wiring Matters",
    sourceUrl: "https://www.theiet.org/",
    standard: "BS",
    category: "Protection",
    region: "UK",
    imageUrl:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=600&q=80",
    publishedAt: subDays(new Date(), 7).toISOString(),
    savedCount: 74,
  },
  {
    id: "power-quality-case",
    title: "Case study: mitigating harmonics in healthcare facilities",
    summary:
      "Active filters reduced THD to below 5% while maintaining transformer loading limits.",
    source: "Power Quality Review",
    sourceUrl: "https://www.powerqualityreview.com/",
    standard: "IEC",
    category: "Case Study",
    region: "Global",
    imageUrl:
      "https://images.unsplash.com/photo-1454123253751-1fe2b9e0c10d?auto=format&fit=crop&w=600&q=80",
    publishedAt: subDays(new Date(), 4).toISOString(),
    savedCount: 142,
  },
  {
    id: "nfpa-grounding",
    title: "NFPA grounding best practices for sensitive electronics",
    summary:
      "Highlights equipotential bonding and inspection intervals for critical loads.",
    source: "NFPA Journal",
    sourceUrl: "https://www.nfpa.org/",
    standard: "NFPA",
    category: "Power Quality",
    region: "North America",
    imageUrl:
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=600&q=80",
    publishedAt: addDays(new Date(), -10).toISOString(),
    savedCount: 52,
  },
];

export type ModuleSummary = {
  module: string;
  status: "Ready" | "Attention" | "Draft";
  updated: string;
  highlights: string[];
};

export const projectModules: ModuleSummary[] = [
  {
    module: "Estimation Load",
    status: "Ready",
    updated: subDays(new Date(), 1).toISOString(),
    highlights: ["Demand factor applied", "Peak load 120 kVA"],
  },
  {
    module: "Voltage Drop",
    status: "Attention",
    updated: subDays(new Date(), 2).toISOString(),
    highlights: ["Feeder exceeds 3%", "Consider larger conductor"],
  },
  {
    module: "Short Circuit",
    status: "Draft",
    updated: subDays(new Date(), 4).toISOString(),
    highlights: ["Awaiting utility fault level"],
  },
  {
    module: "Power Factor Correction",
    status: "Ready",
    updated: subDays(new Date(), 6).toISOString(),
    highlights: ["Target PF 0.95", "Cap bank 120 kVAr"],
  },
];

export type Project = {
  id: string;
  name: string;
  location: string;
  client: string;
  voltage: string;
  system: string;
  tags: string[];
  updatedAt: string;
};

export const projects: Project[] = [
  {
    id: "project-aurora",
    name: "Aurora Data Center",
    location: "Austin, TX",
    client: "Aurora Digital",
    voltage: "480/277V",
    system: "TN-S",
    tags: ["Critical", "Data Center"],
    updatedAt: subDays(new Date(), 1).toISOString(),
  },
  {
    id: "project-horizon",
    name: "Horizon Transit Hub",
    location: "Seattle, WA",
    client: "City Transit",
    voltage: "13.8kV",
    system: "Solidly Grounded",
    tags: ["Infrastructure", "Transportation"],
    updatedAt: subDays(new Date(), 3).toISOString(),
  },
  {
    id: "project-summit",
    name: "Summit Medical Tower",
    location: "Denver, CO",
    client: "Summit Health",
    voltage: "208/120V",
    system: "TN-S",
    tags: ["Healthcare"],
    updatedAt: subDays(new Date(), 5).toISOString(),
  },
];

export type KnowledgeTopic = {
  id: string;
  title: string;
  category: string;
  summary: string;
  outline: string[];
  keyTerms: string[];
};

export const knowledgeTopics: KnowledgeTopic[] = [
  {
    id: "fundamentals",
    title: "Electrical Fundamentals",
    category: "Fundamentals",
    summary: "Understand the relationship between power, current, voltage, and energy.",
    outline: ["Ohm's law", "Single vs three-phase", "Power triangle"],
    keyTerms: ["Voltage", "Current", "Power", "Phase"],
  },
  {
    id: "earthing",
    title: "Earthing and Grounding",
    category: "Earthing",
    summary: "Protect personnel and equipment with robust grounding strategies.",
    outline: ["System grounding", "Bonding practices", "Testing methods"],
    keyTerms: ["Bonding", "Earth electrode", "Touch voltage"],
  },
  {
    id: "protection",
    title: "Protection Fundamentals",
    category: "Protection",
    summary: "Coordinate OCPD selections for safe fault clearing.",
    outline: ["Protective devices", "Coordination basics", "Selectivity"],
    keyTerms: ["OCPD", "Selectivity", "Coordination"],
  },
  {
    id: "short-circuit",
    title: "Short Circuit Basics",
    category: "Short Circuit",
    summary: "Calculate fault levels and equipment withstand ratings.",
    outline: ["Fault types", "Impedance sources", "Duty calculations"],
    keyTerms: ["X/R", "Fault current", "MVA"],
  },
  {
    id: "voltage-drop",
    title: "Voltage Drop Basics",
    category: "Voltage Drop",
    summary: "Manage conductor sizing to control voltage drop limits.",
    outline: ["Feeder vs branch limits", "Impedance", "Load diversity"],
    keyTerms: ["Percent drop", "Impedance", "Feeder"],
  },
  {
    id: "power-factor",
    title: "Power Factor & Correction",
    category: "Power Factor",
    summary: "Improve efficiency by correcting reactive power.",
    outline: ["PF measurement", "Capacitor sizing", "Utility incentives"],
    keyTerms: ["kVAr", "Capacitors", "Reactive power"],
  },
  {
    id: "harmonics",
    title: "Harmonics & Power Quality",
    category: "Power Quality",
    summary: "Reduce distortion with filters and grounding strategies.",
    outline: ["THD metrics", "Sources", "Mitigation"],
    keyTerms: ["THD", "Filters", "Distortion"],
  },
  {
    id: "cable-insulation",
    title: "Cable & Insulation Basics",
    category: "Cables",
    summary: "Select cables based on ampacity, insulation, and environment.",
    outline: ["Ampacity factors", "Insulation types", "Derating"],
    keyTerms: ["Ampacity", "Derating", "Insulation"],
  },
  {
    id: "raceway",
    title: "Raceway Basics",
    category: "Raceway",
    summary: "Determine fill percentages and conduit selection.",
    outline: ["Fill calculations", "Material selection", "Support spacing"],
    keyTerms: ["Conduit", "Fill", "Bend radius"],
  },
  {
    id: "documentation",
    title: "Documentation Essentials",
    category: "Documentation",
    summary: "Prepare SLDs, load schedules, and panel schedules.",
    outline: ["SLDs", "Load schedules", "Panel schedules"],
    keyTerms: ["SLD", "Schedule", "As-built"],
  },
];

export const designModules = [
  "Estimation Load",
  "Protective Device Setting",
  "Short Circuit",
  "Voltage Drop",
  "Power Factor Correction",
  "Power Quality",
  "Conductor Sizing",
  "Raceway Sizing",
];
