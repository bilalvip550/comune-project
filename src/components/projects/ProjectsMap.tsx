"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/lib/db/types";

interface ProjectsMapProps {
  projects: Project[];
}

export function ProjectsMap({ projects }: ProjectsMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<{ remove: () => void } | null>(null);

  const mappableProjects = projects.filter(
    (p) => p.location_lat != null && p.location_lng != null
  );

  useEffect(() => {
    if (!mapRef.current || mappableProjects.length === 0) return;

    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;

      if (cancelled || !mapRef.current) return;

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      const centerLat =
        mappableProjects.reduce((s, p) => s + (p.location_lat ?? 0), 0) /
        mappableProjects.length;
      const centerLng =
        mappableProjects.reduce((s, p) => s + (p.location_lng ?? 0), 0) /
        mappableProjects.length;

      const map = L.map(mapRef.current).setView([centerLat, centerLng], 12);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
      }).addTo(map);

      const icon = L.divIcon({
        className: "",
        html: `<div style="background:#1a6b3c;width:24px;height:24px;border-radius:50%;border:3px solid #b8922a;display:flex;align-items:center;justify-content:center;font-size:12px">📍</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      mappableProjects.forEach((project) => {
        L.marker([project.location_lat!, project.location_lng!], { icon })
          .addTo(map)
          .bindPopup(`<strong>${project.title_ar}</strong><br/>${project.progress}%`);
      });
    }

    initMap();

    return () => {
      cancelled = true;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [mappableProjects]);

  if (mappableProjects.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-md bg-gray-100 text-gray-500">
        لا توجد مواقع جغرافية للمشاريع
      </div>
    );
  }

  return <div ref={mapRef} className="h-96 w-full rounded-md" />;
}
