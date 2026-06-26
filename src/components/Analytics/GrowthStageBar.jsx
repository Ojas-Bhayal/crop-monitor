"use client";

import { useDashboard } from "@/context/DashboardContext";
import { growthStages } from "@/data/mockData";

export default function GrowthStageBar() {
  const { currentGrowthStage, setSelectedWeek, t } = useDashboard();

  return (
    <div className="growth-stage-bar">
      {growthStages.map((stage) => {
        const isActive = stage.label === currentGrowthStage;
        const key = stage.label.toLowerCase();
        return (
          <div
            key={stage.id}
            className={`growth-stage-segment ${isActive ? "active" : ""}`}
            style={Object.assign(
              { cursor: 'pointer', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }, 
              isActive ? { background: stage.color } : {}
            )}
            onClick={() => {
              if (currentGrowthStage !== stage.label && stage.weeks && stage.weeks.length > 0) {
                setSelectedWeek(stage.weeks[0]);
              }
            }}
          >
            {t?.[key] || stage.label}
          </div>
        );
      })}
    </div>
  );
}
