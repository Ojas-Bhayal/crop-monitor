"use client";

import { useDashboard } from "@/context/DashboardContext";
import { SlidersHorizontal } from "lucide-react";

export default function SimulatorControls() {
  const {
    t,
    simulationMode,
    setSimulationMode,
    simTemp,
    setSimTemp,
    simRain,
    setSimRain,
    simMoisture,
    setSimMoisture,
  } = useDashboard();

  return (
    <div className="sidebar-section">
      <div className="section-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <SlidersHorizontal size={14} color="var(--text-secondary)" />
          {t?.simulatorMode || "Interactive Simulator"}
        </div>
        <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
          <input 
            type="checkbox" 
            checked={simulationMode}
            onChange={(e) => setSimulationMode(e.target.checked)}
            style={{ marginRight: "6px" }}
          />
        </label>
      </div>

      {simulationMode && (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "12px" }}>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              <span>{t?.simMoisture || "Soil Moisture (%)"}</span>
              <span>{simMoisture}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={simMoisture}
              onChange={(e) => setSimMoisture(parseInt(e.target.value))}
              className="styled-slider"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              <span>{t?.simTemp || "Temperature (°C)"}</span>
              <span>{simTemp}°C</span>
            </div>
            <input 
              type="range" 
              min="10" 
              max="50" 
              value={simTemp}
              onChange={(e) => setSimTemp(parseInt(e.target.value))}
              className="styled-slider"
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", color: "var(--text-secondary)" }}>
              <span>{t?.simRain || "Rainfall Forecast (mm)"}</span>
              <span>{simRain} mm</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={simRain}
              onChange={(e) => setSimRain(parseInt(e.target.value))}
              className="styled-slider"
            />
          </div>

        </div>
      )}
    </div>
  );
}
