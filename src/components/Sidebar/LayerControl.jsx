"use client";

import { Layers, Grid3X3, Droplets } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

const layers = [
  { id: "true_color", key: "trueColor", Icon: Layers },
  { id: "crop_type", key: "cropType", Icon: Grid3X3 },
  { id: "moisture_stress", key: "moistureStress", Icon: Droplets },
];

export default function LayerControl() {
  const { activeLayer, setActiveLayer, t } = useDashboard();

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">{t?.layerMode || "Map Layers"}</div>

      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {layers.map(({ id, key, Icon }) => (
          <button
            key={id}
            className={`layer-btn ${activeLayer === id ? "active" : ""}`}
            onClick={() => setActiveLayer(id)}
          >
            <Icon size={16} />
            {t?.[key] || key}
          </button>
        ))}
      </div>
    </div>
  );
}
