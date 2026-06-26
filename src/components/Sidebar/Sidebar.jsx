"use client";

import { Satellite, Languages } from "lucide-react";
import DemoModeSelector from "./DemoModeSelector";
import LayerControl from "./LayerControl";
import AOISelector from "./AOISelector";
import CropStageFilter from "./CropStageFilter";
import DateRangeSlider from "./DateRangeSlider";
import SimulatorControls from "./SimulatorControls";
import { useDashboard } from "@/context/DashboardContext";

export default function Sidebar() {
  const { language, setLanguage, t } = useDashboard();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "hi" : "en");
  };

  return (
    <aside className="sidebar print:hidden">
      {/* Header */}
      <div className="sidebar-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div className="sidebar-logo">
            <Satellite size={16} color="var(--bg-primary)" />
          </div>
          <div>
            <div className="sidebar-title">CropSense AI</div>
            <div className="sidebar-subtitle">{t?.satelliteDashboard || "Satellite Monitoring Dashboard"}</div>
          </div>
        </div>
        <button 
          onClick={toggleLanguage}
          className="icon-btn"
          title="Toggle Language (EN/HI)"
          style={{ background: "transparent", border: "1px solid var(--border-color)", borderRadius: "6px", padding: "6px", cursor: "pointer", color: "var(--text-secondary)" }}
        >
          <Languages size={16} />
        </button>
      </div>

      {/* Sub-components */}
      <DemoModeSelector />
      <LayerControl />
      <AOISelector />
      <CropStageFilter />
      <DateRangeSlider />
      <SimulatorControls />
    </aside>
  );
}
