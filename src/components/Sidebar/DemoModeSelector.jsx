"use client";

import { useDashboard } from "@/context/DashboardContext";
import scenarios from "@/data/mockData";

export default function DemoModeSelector() {
  const { activeScenario, currentScenario, switchScenario, t } = useDashboard();

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">{t?.demoMode || "Demo Mode"}</div>

      <select
        className="custom-select"
        value={activeScenario}
        onChange={(e) => switchScenario(e.target.value)}
      >
        {Object.values(scenarios).map((scenario) => (
          <option key={scenario.id} value={scenario.id}>
            {t?.[scenario.id] || scenario.label}
          </option>
        ))}
      </select>

      <p
        style={{
          fontSize: "11px",
          color: "var(--text-muted)",
          marginTop: "8px",
        }}
      >
        {t?.[`${currentScenario.id}_sub`] || currentScenario.subtitle}
      </p>
    </div>
  );
}
