/**
 * Core domain identifiers for EarthMemory's four monitoring areas.
 */
export type DomainId = "forest" | "water" | "urban" | "flood";

/**
 * Single yearly measurement point used in the timeline & trend chart.
 */
export interface TimelinePoint {
  year: number;
  /** Primary metric value (e.g., canopy % or surface area in km²) */
  value: number;
  /** Change relative to the baseline year (e.g., -12.4 km²) */
  deltaKm2: number;
}

/**
 * Represents one monitored environmental region on the EarthMemory map.
 */
export interface RegionObservation {
  id: string;
  domain: DomainId;
  name: string;
  location: string;
  /** [longitude, latitude] for MapLibre GL JS */
  coordinates: [number, number];
  zoom: number;
  period: string;
  affectedAreaKm2: number;
  changeDirection: "loss" | "gain" | "expansion" | "alert";
  metricLabel: string;
  metricUnit: string;
  confidence: "High" | "Moderate" | "Preliminary";
  /** Separates observed physical change from unverified causes */
  causeStatus: "Cause not verified" | "Under investigation";
  possibleExplanation: string;
  evidenceSources: string[];
  timeline: TimelinePoint[];
}

/**
 * Metadata for each of the four environmental domains.
 */
export interface DomainConfig {
  id: DomainId;
  title: string;
  shortTitle: string;
  description: string;
  accentColor: string;
  badgeClass: string;
  activeSites: number;
  totalChangeKm2: string;
  spectralIndex: string;
  primarySensors: string;
}
