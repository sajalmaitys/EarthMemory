import { DomainConfig, RegionObservation } from "@/types/earth";

/**
 * Configuration for the four core monitoring domains in EarthMemory.
 * Every domain shares the same map, timeline, and evidence panel.
 */
export const DOMAINS: DomainConfig[] = [
  {
    id: "forest",
    title: "Forest & Vegetation",
    shortTitle: "Forest",
    description: "Monitor canopy density, tree-cover loss, and regrowth.",
    accentColor: "#10b981",
    badgeClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    activeSites: 142,
    totalChangeKm2: "-18.6 km²",
  },
  {
    id: "water",
    title: "River & Lake Changes",
    shortTitle: "Water",
    description: "Track river courses, lake surface area, and wetlands.",
    accentColor: "#38bdf8",
    badgeClass: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    activeSites: 89,
    totalChangeKm2: "-14.2 km²",
  },
  {
    id: "urban",
    title: "Urban Expansion",
    shortTitle: "Urban",
    description: "Measure built-up growth and land-use conversion.",
    accentColor: "#f59e0b",
    badgeClass: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    activeSites: 116,
    totalChangeKm2: "+24.8 km²",
  },
  {
    id: "flood",
    title: "Flood & Coastal",
    shortTitle: "Coastal",
    description: "Detect flood extent, shoreline shifts, and erosion.",
    accentColor: "#a855f7",
    badgeClass: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    activeSites: 64,
    totalChangeKm2: "+31.5 km²",
  },
];

/**
 * Sample regional observations across all four domains.
 * Note: In later steps, these will be fetched from FastAPI + MongoDB + Sentinel-2/Landsat.
 */
export const OBSERVATIONS: RegionObservation[] = [
  {
    id: "sundarbans-north",
    domain: "forest",
    name: "West Bengal Forest Belt",
    location: "West Bengal, India",
    coordinates: [88.85, 22.15],
    zoom: 7.5,
    period: "2015–2025",
    affectedAreaKm2: 12.4,
    changeDirection: "loss",
    metricLabel: "Vegetation Cover",
    metricUnit: "km²",
    confidence: "High",
    causeStatus: "Cause not verified",
    possibleExplanation:
      "Land conversion, vegetation loss, or seasonal moisture differences. Further field investigation required.",
    evidenceSources: ["Sentinel-2 L2A", "Landsat 8/9", "NDVI Time-Series"],
    timeline: [
      { year: 2015, value: 420.0, deltaKm2: 0 },
      { year: 2017, value: 417.8, deltaKm2: -2.2 },
      { year: 2019, value: 414.5, deltaKm2: -5.5 },
      { year: 2021, value: 411.2, deltaKm2: -8.8 },
      { year: 2023, value: 409.1, deltaKm2: -10.9 },
      { year: 2025, value: 407.6, deltaKm2: -12.4 },
    ],
  },
  {
    id: "aral-basin",
    domain: "water",
    name: "Southern Basin Wetlands",
    location: "Central Asia",
    coordinates: [59.6, 44.8],
    zoom: 6.2,
    period: "2015–2025",
    affectedAreaKm2: 14.2,
    changeDirection: "loss",
    metricLabel: "Surface Water Area",
    metricUnit: "km²",
    confidence: "High",
    causeStatus: "Cause not verified",
    possibleExplanation:
      "Reduced seasonal inflow, evaporation shifts, or upstream diversion. Requires hydrological verification.",
    evidenceSources: ["Landsat 8/9", "Sentinel-2 NDWI", "Rainfall Anomaly"],
    timeline: [
      { year: 2015, value: 310.0, deltaKm2: 0 },
      { year: 2017, value: 306.4, deltaKm2: -3.6 },
      { year: 2019, value: 302.1, deltaKm2: -7.9 },
      { year: 2021, value: 299.5, deltaKm2: -10.5 },
      { year: 2023, value: 297.0, deltaKm2: -13.0 },
      { year: 2025, value: 295.8, deltaKm2: -14.2 },
    ],
  },
  {
    id: "bengaluru-periurban",
    domain: "urban",
    name: "Outer Corridor Expansion",
    location: "Karnataka, India",
    coordinates: [77.6, 12.97],
    zoom: 9.0,
    period: "2015–2025",
    affectedAreaKm2: 24.8,
    changeDirection: "expansion",
    metricLabel: "Built-Up Footprint",
    metricUnit: "km²",
    confidence: "High",
    causeStatus: "Under investigation",
    possibleExplanation:
      "Conversion of agricultural and scrubland parcels into residential and transport infrastructure.",
    evidenceSources: ["Sentinel-2 RGB/NIR", "NDBI Index", "Parcel Boundaries"],
    timeline: [
      { year: 2015, value: 180.0, deltaKm2: 0 },
      { year: 2017, value: 184.5, deltaKm2: 4.5 },
      { year: 2019, value: 189.2, deltaKm2: 9.2 },
      { year: 2021, value: 194.8, deltaKm2: 14.8 },
      { year: 2023, value: 200.1, deltaKm2: 20.1 },
      { year: 2025, value: 204.8, deltaKm2: 24.8 },
    ],
  },
  {
    id: "mekong-delta-coast",
    domain: "flood",
    name: "Delta Shoreline & Floodplain",
    location: "Mekong Delta, Vietnam",
    coordinates: [105.78, 9.75],
    zoom: 7.4,
    period: "2015–2025",
    affectedAreaKm2: 31.5,
    changeDirection: "alert",
    metricLabel: "Flooded & Eroded Zone",
    metricUnit: "km²",
    confidence: "Moderate",
    causeStatus: "Cause not verified",
    possibleExplanation:
      "Monsoon surge extent combined with coastal sediment shifts and land subsidence.",
    evidenceSources: ["Sentinel-1 SAR", "Sentinel-2 Optical", "Tidal Records"],
    timeline: [
      { year: 2015, value: 95.0, deltaKm2: 0 },
      { year: 2017, value: 101.2, deltaKm2: 6.2 },
      { year: 2019, value: 108.4, deltaKm2: 13.4 },
      { year: 2021, value: 115.0, deltaKm2: 20.0 },
      { year: 2023, value: 121.6, deltaKm2: 26.6 },
      { year: 2025, value: 126.5, deltaKm2: 31.5 },
    ],
  },
];
