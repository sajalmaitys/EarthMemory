"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import { DomainConfig, RegionObservation } from "@/types/earth";

interface EarthMapProps {
  observations: RegionObservation[];
  domains: DomainConfig[];
  selectedObservation: RegionObservation;
  onSelectObservation: (obs: RegionObservation) => void;
}

/**
 * Interactive MapLibre GL JS world map shared across all four domains.
 * Uses Carto Dark Matter raster tiles so no external API key is required.
 */
export function EarthMap({
  observations,
  domains,
  selectedObservation,
  onSelectObservation,
}: EarthMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  // Initialize MapLibre once on mount
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.js");

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          "esri-dark": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "© Esri, HERE, Garmin, © OpenStreetMap contributors",
          },
        },
        layers: [
          {
            id: "esri-dark-layer",
            type: "raster",
            source: "esri-dark",
            minzoom: 0,
            maxzoom: 16,
          },
        ],
      },
      center: selectedObservation.coordinates,
      zoom: 2.2,
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Render clickable markers whenever observations or selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    observations.forEach((obs) => {
      const domain = domains.find((d) => d.id === obs.domain);
      const color = domain?.accentColor ?? "#10b981";
      const isSelected = obs.id === selectedObservation.id;

      const el = document.createElement("button");
      el.type = "button";
      el.ariaLabel = obs.name;
      el.style.width = isSelected ? "22px" : "16px";
      el.style.height = isSelected ? "22px" : "16px";
      el.style.borderRadius = "9999px";
      el.style.backgroundColor = color;
      el.style.border = isSelected ? "3px solid #ffffff" : "2px solid #080D17";
      el.style.boxShadow = isSelected
        ? `0 0 0 6px ${color}40, 0 4px 12px rgba(0,0,0,0.6)`
        : `0 0 0 3px ${color}30`;
      el.style.cursor = "pointer";
      el.style.transition = "transform 150ms ease";

      el.addEventListener("click", () => onSelectObservation(obs));

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(obs.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [observations, domains, selectedObservation, onSelectObservation]);

  // Smoothly fly to the selected observation
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.flyTo({
      center: selectedObservation.coordinates,
      zoom: selectedObservation.zoom,
      duration: 1100,
      essential: true,
    });
  }, [selectedObservation]);

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080D17] lg:h-[420px]">
      <div ref={mapContainerRef} className="h-full w-full" />

      {/* Floating region badge */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/10 bg-[#080D17]/85 px-3.5 py-2 backdrop-blur">
        <p className="text-[11px] uppercase tracking-wider text-emerald-400">
          Active Study Area
        </p>
        <p className="text-sm font-semibold text-white">
          {selectedObservation.name}
        </p>
      </div>
    </div>
  );
}
