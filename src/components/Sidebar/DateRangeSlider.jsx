"use client";

import { Calendar } from "lucide-react";
import { useDashboard } from "@/context/DashboardContext";

export default function DateRangeSlider() {
  const { selectedWeek, setSelectedWeek, currentScenario, t } = useDashboard();

  const currentEntry = currentScenario.timeSeries[selectedWeek - 1];

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">{t?.dateRange || "Temporal Navigation"}</div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "10px",
        }}
      >
        <Calendar size={16} style={{ color: "var(--accent-blue)", flexShrink: 0 }} />

        <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-primary)" }}>
          {t?.week || "Week"} {selectedWeek}
        </span>

        {currentEntry && (
          <span style={{ fontSize: "12px", color: "var(--text-muted)", marginLeft: "auto" }}>
            {currentEntry.date}
          </span>
        )}
      </div>

      <input
        type="range"
        className="custom-range"
        min={1}
        max={16}
        value={selectedWeek}
        onChange={(e) => setSelectedWeek(Number(e.target.value))}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "10px",
          color: "var(--text-muted)",
          marginTop: "6px",
        }}
      >
        <span>W1</span>
        <span>W16</span>
      </div>
    </div>
  );
}
