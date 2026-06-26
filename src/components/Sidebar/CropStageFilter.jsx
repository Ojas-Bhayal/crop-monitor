"use client";

import { useDashboard } from "@/context/DashboardContext";
import { growthStages } from "@/data/mockData";

export default function CropStageFilter() {
  const { currentGrowthStage, setSelectedWeek, t } = useDashboard();

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">{t?.cropStage || "Growth Stage"}</div>

      <div className="chip-group">
        {growthStages.map((stage) => {
          const key = stage.label.toLowerCase();
          return (
            <button
              key={stage.id}
              className={`chip ${currentGrowthStage === stage.label ? "active" : ""}`}
              onClick={() => {
                if (currentGrowthStage !== stage.label && stage.weeks && stage.weeks.length > 0) {
                  setSelectedWeek(stage.weeks[0]);
                }
              }}
            >
              {t?.[key] || stage.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
