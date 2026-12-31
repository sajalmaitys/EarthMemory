"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { Layers, RotateCcw } from "lucide-react";
import { DomainConfig, RegionObservation } from "@/types/earth";

interface EarthMapProps {
  observations: RegionObservation[];
  domains: DomainConfig[];
  selectedObservation: RegionObservation;
  onSelectObservation: (obs: RegionObservation) => void;
}

type BasemapMode = "canvas" | "satellite";

/**
 * Interactive MapLibre GL JS world map shared across all four domains.
 * Supports toggling between Light Canvas and Satellite Imagery basemaps.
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
  const [basemap, setBasemap] = useState<BasemapMode>("canvas");

  // Initialize MapLibre once on mount
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.js");

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          "esri-light": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "© Esri, HERE, Garmin, © OpenStreetMap contributors",
          },
          "esri-satellite": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "© Esri, Maxar, Earthstar Geographics",
          },
        },
        layers: [
          {
            id: "esri-light-layer",
            type: "raster",
            source: "esri-light",
            minzoom: 0,
            maxzoom: 16,
            layout: { visibility: "visible" },
          },
          {
            id: "esri-satellite-layer",
            type: "raster",
            source: "esri-satellite",
            minzoom: 0,
            maxzoom: 16,
            layout: { visibility: "none" },
          },
        ],
      },
      center: selectedObservation.coordinates,
      zoom: 2.2,
    });

    map.on("load", () => {
      const features = observations.map((obs) => {
        const [lng, lat] = obs.coordinates;
        const dLng = 0.45;
        const dLat = 0.35;
        return {
          type: "Feature" as const,
          properties: { id: obs.id, name: obs.name },
          geometry: {
            type: "Polygon" as const,
            coordinates: [
              [
                [lng - dLng, lat - dLat],
                [lng + dLng, lat - dLat],
                [lng + dLng, lat + dLat],
                [lng - dLng, lat + dLat],
                [lng - dLng, lat - dLat],
              ],
            ],
          },
        };
      });

      map.addSource("study-zones", {
        type: "geojson",
        data: { type: "FeatureCollection", features },
      });

      map.addLayer({
        id: "study-zones-fill",
        type: "fill",
        source: "study-zones",
        paint: {
          "fill-color": "#fe6e00",
          "fill-opacity": [
            "case",
            ["==", ["get", "id"], selectedObservation.id],
            0.25,
            0.08,
          ],
        },
      });

      map.addLayer({
        id: "study-zones-outline",
        type: "line",
        source: "study-zones",
        paint: {
          "line-color": "#fe6e00",
          "line-width": [
            "case",
            ["==", ["get", "id"], selectedObservation.id],
            2.5,
            1.2,
          ],
          "line-dasharray": [2, 2],
        },
      });
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Toggle basemap layer visibility
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    map.setLayoutProperty(
      "esri-light-layer",
      "visibility",
      basemap === "canvas" ? "visible" : "none"
    );
    map.setLayoutProperty(
      "esri-satellite-layer",
      "visibility",
      basemap === "satellite" ? "visible" : "none"
    );
  }, [basemap]);

  // Render clickable markers whenever observations or selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    observations.forEach((obs) => {
      const domain = domains.find((d) => d.id === obs.domain);
      const color = domain?.accentColor ?? "#fe6e00";
      const isSelected = obs.id === selectedObservation.id;

      const el = document.createElement("button");
      el.type = "button";
      el.ariaLabel = obs.name;
      el.style.width = isSelected ? "22px" : "16px";
      el.style.height = isSelected ? "22px" : "16px";
      el.style.borderRadius = "9999px";
      el.style.backgroundColor = color;
      el.style.border = isSelected ? "3px solid #ffffff" : "2px solid #423d38";
      el.style.boxShadow = isSelected
        ? `0 0 0 6px ${color}40, 0 4px 12px rgba(0,0,0,0.25)`
        : `0 0 0 3px ${color}25`;
      el.style.cursor = "pointer";
      el.style.transition = "transform 150ms ease";

      el.addEventListener("click", () => onSelectObservation(obs));

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat(obs.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [observations, domains, selectedObservation, onSelectObservation]);

  // Smoothly fly to the selected observation & highlight its polygon
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (map.getLayer("study-zones-fill")) {
      map.setPaintProperty("study-zones-fill", "fill-opacity", [
        "case",
        ["==", ["get", "id"], selectedObservation.id],
        0.25,
        0.08,
      ]);
      map.setPaintProperty("study-zones-outline", "line-width", [
        "case",
        ["==", ["get", "id"], selectedObservation.id],
        2.5,
        1.2,
      ]);
    }

    map.flyTo({
      center: selectedObservation.coordinates,
      zoom: selectedObservation.zoom,
      duration: 1100,
      essential: true,
    });
  }, [selectedObservation]);

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [30, 15],
      zoom: 1.5,
      duration: 900,
    });
  };

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-lg border border-[#e3e0dd] bg-[#f3f4f6] lg:h-[420px]">
      <div ref={mapContainerRef} className="h-full w-full" />

      {/* Floating frosted region badge */}
      <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/10 bg-black/70 px-3.5 py-2 text-white backdrop-blur-[12px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#ffb74d]">
          Active Study Area
        </p>
        <p className="text-sm font-bold text-white">
          {selectedObservation.name}
        </p>
      </div>

      {/* Map layer & global view controls */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <div className="flex overflow-hidden rounded-md border border-white/10 bg-black/70 p-0.5 text-white backdrop-blur-[12px]">
          <button
            type="button"
            onClick={() => setBasemap("canvas")}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-semibold transition ${
              basemap === "canvas"
                ? "bg-[#fe6e00] text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Layers size={12} />
            Canvas
          </button>
          <button
            type="button"
            onClick={() => setBasemap("satellite")}
            className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
              basemap === "satellite"
                ? "bg-[#fe6e00] text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            Satellite
          </button>
        </div>

        <button
          type="button"
          onClick={handleResetView}
          className="flex items-center gap-1.5 rounded-md border border-white/10 bg-black/70 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur-[12px] transition hover:bg-[#fe6e00]"
        >
          <RotateCcw size={12} />
          Global View
        </button>
      </div>
    </div>
  );
}
