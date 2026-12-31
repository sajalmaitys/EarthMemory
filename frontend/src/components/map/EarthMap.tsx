"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { Layers, RotateCcw, Globe, Map as MapIcon, Compass } from "lucide-react";
import { DomainConfig, RegionObservation } from "@/types/earth";

interface EarthMapProps {
  observations: RegionObservation[];
  domains: DomainConfig[];
  selectedObservation: RegionObservation;
  onSelectObservation: (obs: RegionObservation) => void;
}

type BasemapMode = "canvas" | "satellite" | "terrain";
type ProjectionMode = "globe" | "mercator";

/**
 * Modern interactive MapLibre GL JS map with:
 * - 3D Globe / 2D Flat projection toggle
 * - Canvas / Satellite / Terrain basemap switcher
 * - Hover tooltips, pulsing active marker, and GeoJSON study-area polygons
 * - Live cursor Lat / Lng / Zoom telemetry HUD + metric ScaleControl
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
  const popupRef = useRef<maplibregl.Popup | null>(null);

  const [basemap, setBasemap] = useState<BasemapMode>("satellite");
  const [projection, setProjection] = useState<ProjectionMode>("globe");
  const [cursorCoords, setCursorCoords] = useState<{
    lng: number;
    lat: number;
    zoom: number;
  }>({
    lng: selectedObservation.coordinates[0],
    lat: selectedObservation.coordinates[1],
    zoom: selectedObservation.zoom,
  });

  // Initialize MapLibre once on mount
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    maplibregl.setWorkerUrl("/maplibre-gl-worker.js");

    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        projection: { type: "globe" },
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
          "esri-terrain": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
            attribution: "© Esri, USGS, NOAA",
          },
          "esri-labels": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
          },
          "esri-roads": {
            type: "raster",
            tiles: [
              "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}",
            ],
            tileSize: 256,
          },
        },
        layers: [
          {
            id: "esri-light-layer",
            type: "raster",
            source: "esri-light",
            minzoom: 0,
            maxzoom: 16,
            layout: { visibility: "none" },
          },
          {
            id: "esri-satellite-layer",
            type: "raster",
            source: "esri-satellite",
            minzoom: 0,
            maxzoom: 18,
            layout: { visibility: "visible" },
          },
          {
            id: "esri-roads-layer",
            type: "raster",
            source: "esri-roads",
            minzoom: 0,
            maxzoom: 18,
            layout: { visibility: "visible" },
          },
          {
            id: "esri-labels-layer",
            type: "raster",
            source: "esri-labels",
            minzoom: 0,
            maxzoom: 18,
            layout: { visibility: "visible" },
          },
          {
            id: "esri-terrain-layer",
            type: "raster",
            source: "esri-terrain",
            minzoom: 0,
            maxzoom: 16,
            layout: { visibility: "none" },
          },
        ],
      },
      center: selectedObservation.coordinates,
      zoom: 10.5,
      pitch: 0,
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

    // Live telemetry coordinate tracking
    map.on("mousemove", (e) => {
      setCursorCoords({
        lng: Number(e.lngLat.lng.toFixed(3)),
        lat: Number(e.lngLat.lat.toFixed(3)),
        zoom: Number(map.getZoom().toFixed(1)),
      });
    });
    map.on("zoomend", () => {
      setCursorCoords((prev) => ({
        ...prev,
        zoom: Number(map.getZoom().toFixed(1)),
      }));
    });

    map.addControl(
      new maplibregl.NavigationControl({ visualizePitch: true }),
      "top-right"
    );
    map.addControl(new maplibregl.FullscreenControl(), "top-right");
    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 90, unit: "metric" }),
      "bottom-right"
    );

    popupRef.current = new maplibregl.Popup({
      closeButton: false,
      closeOnClick: false,
      offset: 16,
    });

    mapRef.current = map;

    return () => {
      popupRef.current?.remove();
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
    map.setLayoutProperty(
      "esri-roads-layer",
      "visibility",
      basemap === "satellite" ? "visible" : "none"
    );
    map.setLayoutProperty(
      "esri-labels-layer",
      "visibility",
      basemap === "satellite" ? "visible" : "none"
    );
    map.setLayoutProperty(
      "esri-terrain-layer",
      "visibility",
      basemap === "terrain" ? "visible" : "none"
    );
  }, [basemap]);

  // Toggle 3D Globe vs 2D Flat Mercator projection
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    map.setProjection({ type: projection });
  }, [projection]);

  // Render clickable markers with hover popups
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    observations.forEach((obs) => {
      const domain = domains.find((d) => d.id === obs.domain);
      const color = domain?.accentColor ?? "#fe6e00";
      const isSelected = obs.id === selectedObservation.id;

      const wrapper = document.createElement("button");
      wrapper.type = "button";
      wrapper.ariaLabel = obs.name;
      wrapper.style.position = "relative";
      wrapper.style.display = "flex";
      wrapper.style.alignItems = "center";
      wrapper.style.justifyContent = "center";
      wrapper.style.width = isSelected ? "28px" : "20px";
      wrapper.style.height = isSelected ? "28px" : "20px";
      wrapper.style.cursor = "pointer";
      wrapper.style.background = "transparent";
      wrapper.style.border = "none";
      wrapper.style.padding = "0";

      if (isSelected) {
        const pulse = document.createElement("span");
        pulse.className = "animate-ping";
        pulse.style.position = "absolute";
        pulse.style.width = "28px";
        pulse.style.height = "28px";
        pulse.style.borderRadius = "9999px";
        pulse.style.backgroundColor = color;
        pulse.style.opacity = "0.45";
        wrapper.appendChild(pulse);
      }

      const dot = document.createElement("span");
      dot.style.position = "relative";
      dot.style.width = isSelected ? "18px" : "13px";
      dot.style.height = isSelected ? "18px" : "13px";
      dot.style.borderRadius = "9999px";
      dot.style.backgroundColor = color;
      dot.style.border = isSelected ? "3px solid #ffffff" : "2px solid #423d38";
      dot.style.boxShadow = "0 2px 8px rgba(0,0,0,0.35)";
      wrapper.appendChild(dot);

      wrapper.addEventListener("click", () => onSelectObservation(obs));
      wrapper.addEventListener("mouseenter", () => {
        if (!popupRef.current) return;
        popupRef.current
          .setLngLat(obs.coordinates)
          .setHTML(
            `<div style="font-family: ui-sans-serif, system-ui, sans-serif; padding: 2px 4px; color: #423d38;">
              <div style="font-size: 11px; font-weight: 700; color: #fe6e00; text-transform: uppercase;">${obs.domain}</div>
              <div style="font-size: 13px; font-weight: 700; margin-top: 2px;">${obs.name}</div>
              <div style="font-size: 11px; color: #797067;">${obs.affectedAreaKm2} ${obs.metricUnit} (${obs.period})</div>
            </div>`
          )
          .addTo(map);
      });
      wrapper.addEventListener("mouseleave", () => {
        popupRef.current?.remove();
      });

      const marker = new maplibregl.Marker({ element: wrapper })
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
      zoom: Math.max(selectedObservation.zoom, 10.5),
      pitch: 0,
      duration: 1200,
      essential: true,
    });
  }, [selectedObservation]);

  const handleResetView = () => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({
      center: [30, 18],
      zoom: 1.6,
      pitch: 10,
      duration: 1000,
    });
  };

  return (
    <div className="relative h-[400px] w-full overflow-hidden rounded-lg border border-[#e3e0dd] bg-[#0d131f] lg:h-[440px]">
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

      {/* Bottom-left modern map toolbar */}
      <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
        {/* Basemap switcher */}
        <div className="flex overflow-hidden rounded-md border border-white/10 bg-black/70 p-0.5 text-white backdrop-blur-[12px]">
          {(
            [
              ["canvas", "Canvas"],
              ["satellite", "Satellite"],
              ["terrain", "Terrain"],
            ] as [BasemapMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              type="button"
              onClick={() => setBasemap(mode)}
              className={`flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition ${
                basemap === mode
                  ? "bg-[#fe6e00] text-white"
                  : "text-white/75 hover:text-white"
              }`}
            >
              {mode === "canvas" && <Layers size={12} />}
              {label}
            </button>
          ))}
        </div>

        {/* 3D Globe / 2D Flat toggle */}
        <div className="flex overflow-hidden rounded-md border border-white/10 bg-black/70 p-0.5 text-white backdrop-blur-[12px]">
          <button
            type="button"
            onClick={() => setProjection("globe")}
            className={`flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition ${
              projection === "globe"
                ? "bg-[#fe6e00] text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <Globe size={12} />
            3D Globe
          </button>
          <button
            type="button"
            onClick={() => setProjection("mercator")}
            className={`flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold transition ${
              projection === "mercator"
                ? "bg-[#fe6e00] text-white"
                : "text-white/75 hover:text-white"
            }`}
          >
            <MapIcon size={12} />
            2D Flat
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

      {/* Live Telemetry Coordinates HUD */}
      <div className="pointer-events-none absolute bottom-12 right-3 hidden items-center gap-2 rounded-md border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-[12px] sm:flex">
        <Compass size={12} className="text-[#fe6e00]" />
        <span>
          {cursorCoords.lat.toFixed(2)}°, {cursorCoords.lng.toFixed(2)}° • Z
          {cursorCoords.zoom}
        </span>
      </div>
    </div>
  );
}
