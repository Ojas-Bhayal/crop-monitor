"use client";

import { DashboardProvider } from "@/context/DashboardContext";
import Sidebar from "@/components/Sidebar/Sidebar";
import dynamic from "next/dynamic";
import Analytics from "@/components/Analytics/Analytics";

// Leaflet must be loaded client-side only (no SSR)
const MapViewer = dynamic(() => import("@/components/MapViewer/MapViewer"), {
  ssr: false,
  loading: () => (
    <div className="map-container flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-2 border-[var(--accent-blue)] border-t-transparent rounded-full mx-auto mb-3"></div>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Loading satellite imagery...
        </p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <DashboardProvider>
      <div className="dashboard-layout print:block">
        <Sidebar />
        <MapViewer />
        <Analytics />
      </div>
    </DashboardProvider>
  );
}
