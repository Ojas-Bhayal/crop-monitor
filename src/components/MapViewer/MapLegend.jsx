"use client";

import { useDashboard } from "@/context/DashboardContext";
import { cropColors } from "@/data/mockData";

// Only display the five primary crops in the legend
const legendCrops = [
  { name: "Soybean", color: cropColors.Soybean },
  { name: "Wheat", color: cropColors.Wheat },
  { name: "Rice", color: cropColors.Rice },
  { name: "Corn", color: cropColors.Corn },
  { name: "Gram", color: cropColors.Gram },
];

export default function MapLegend() {
  const { activeLayer, drawnPolygonsArea } = useDashboard();

  // ── True-color (satellite) legend ───────────────────────
  if (activeLayer === "true_color") {
    return (
      <div className="map-legend animate-fade-in">
        <div className="map-legend-title">Satellite Imagery</div>
        <div className="legend-item">
          <span
            className="legend-color"
            style={{
              background: "transparent",
              border: drawnPolygonsArea > 0 ? "2px solid #3b82f6" : "2px dashed #ffffff",
            }}
          />
          <span>{drawnPolygonsArea > 0 ? "Custom Boundary" : "Farm Boundary"}</span>
        </div>
      </div>
    );
  }

  // ── Crop-type legend ────────────────────────────────────
  if (activeLayer === "crop_type") {
    return (
      <div className="map-legend animate-fade-in">
        <div className="map-legend-title">Crop Classification</div>
        {legendCrops.map((crop) => (
          <div key={crop.name} className="legend-item">
            <span
              className="legend-color"
              style={{ background: crop.color }}
            />
            <span>{crop.name}</span>
          </div>
        ))}
      </div>
    );
  }

  // ── Moisture-stress legend ──────────────────────────────
  if (activeLayer === "moisture_stress") {
    return (
      <div className="map-legend animate-fade-in">
        <div className="map-legend-title">Moisture Stress</div>
        <div
          className="legend-gradient"
          style={{
            background:
              "linear-gradient(to right, #1E40AF, #0EA5E9, #F59E0B, #F97316, #DC2626)",
          }}
        />
        <div className="legend-labels">
          <span>Low Stress</span>
          <span>Severe Stress</span>
        </div>
      </div>
    );
  }

  return null;
}
