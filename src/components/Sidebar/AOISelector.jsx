"use client";

import { MapPin } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function AOISelector() {
  const { currentScenario, t, drawnPolygonsArea } = useDashboard();
  const { name, area } = currentScenario.farm.properties;
  const [lat, lng] = currentScenario.mapCenter;

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">{t?.areaOfInterest || "Area of Interest"}</div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
        <MapPin
          size={18}
          style={{ color: "var(--accent-blue)", flexShrink: 0, marginTop: "2px" }}
        />

        <div>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "4px",
            }}
          >
            {name}
          </div>

          <div
            style={{
              fontSize: "12px",
              color: "var(--text-secondary)",
              marginBottom: "2px",
            }}
          >
            Area: {area}
          </div>

          {drawnPolygonsArea > 0 && (
            <div
              style={{
                fontSize: "12px",
                color: "var(--accent-blue)",
                marginBottom: "2px",
                fontWeight: 600
              }}
            >
              {t?.drawnArea || "Drawn Area"}: {drawnPolygonsArea.toFixed(2)} {t?.hectares || "ha"}
            </div>
          )}

          <div
            style={{
              fontSize: "11px",
              color: "var(--text-muted)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {lat.toFixed(4)}°N, {lng.toFixed(4)}°E
          </div>
        </div>
      </div>
    </div>
  );
}
