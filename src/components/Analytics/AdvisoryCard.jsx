"use client";

import { useDashboard } from "@/context/DashboardContext";
import { AlertTriangle, Info } from "lucide-react";

const urgencyColors = {
  low: "#34d399",
  moderate: "#fbbf24",
  high: "#f87171",
};

export default function AdvisoryCard() {
  const { currentScenario, t, simulationMode, simMoisture, simTemp, simRain } = useDashboard();
  
  let advisory = currentScenario.advisory;

  // Simulator Logic Overrides
  if (simulationMode) {
    let urgency = "low";
    let title = t?.lowStress || "Low Stress";
    let message = t?.adv_low || "No irrigation needed — soil moisture adequate.";
    
    if (simMoisture < 15 || simTemp > 40) {
      urgency = "high";
      title = t?.severeStress || "Severe Stress";
      message = t?.adv_severe || "⚠️ Action Required: Apply 15mm irrigation within 24 hours.";
    } else if (simMoisture < 30 || (simTemp > 35 && simRain < 10)) {
      urgency = "moderate";
      title = t?.moderateStress || "Moderate Stress";
      message = t?.adv_moderate || "Schedule irrigation in 3 days — monitor evapotranspiration.";
    }

    // Adjust if rain is high
    if (simRain > 20) {
      urgency = "low";
      title = t?.lowStress || "Low Stress";
      message = "Heavy rainfall forecast. Suspend irrigation.";
    }

    advisory = {
      ...advisory,
      urgency,
      title,
      message,
      soilMoisture: simMoisture,
      etRate: (simTemp / 10).toFixed(1), // Mock simulated ET rate based on temp
      recommendation: "Simulation mode active. Metrics are mathematically derived from sliders.",
      confidence: 100
    };
  }

  const color = urgencyColors[advisory.urgency];

  return (
    <div className={`advisory-card urgency-${advisory.urgency}`}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 6,
        }}
      >
        <AlertTriangle size={16} style={{ color, flexShrink: 0 }} />
        <span className="advisory-title" style={{ color }}>
          {advisory.title}
        </span>
      </div>

      {/* Message */}
      <p className="advisory-message">{advisory.message}</p>

      {/* 2×2 Metric Grid */}
      <div className="advisory-metrics">
        <div className="advisory-metric">
          <div className="advisory-metric-label" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {t?.soilMoisture || "Soil Moisture"}
            <span className="group relative flex items-center justify-center cursor-help">
              <Info size={12} style={{ color: "var(--text-muted)" }} />
              <span className="absolute bottom-full mb-2 hidden w-max max-w-[200px] whitespace-normal rounded bg-[var(--bg-card)] border border-[var(--border-primary)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] shadow-lg group-hover:block z-[9999]">
                Volumetric water content in root zone.
              </span>
            </span>
          </div>
          <div className="advisory-metric-value" style={{ color }}>
            {advisory.soilMoisture}%
          </div>
        </div>
        <div className="advisory-metric">
          <div className="advisory-metric-label" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {t?.daysSinceIrrigation || "Days Since Irrigation"}
          </div>
          <div className="advisory-metric-value" style={{ color }}>
            {advisory.daysSinceIrrigation}
          </div>
        </div>
        <div className="advisory-metric">
          <div className="advisory-metric-label" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {t?.etRate || "ET Rate"}
            <span className="group relative flex items-center justify-center cursor-help">
              <Info size={12} style={{ color: "var(--text-muted)" }} />
              <span className="absolute bottom-full mb-2 hidden w-max max-w-[200px] whitespace-normal rounded bg-[var(--bg-card)] border border-[var(--border-primary)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] shadow-lg group-hover:block z-[9999]">
                Evapotranspiration: Water lost to air.
              </span>
            </span>
          </div>
          <div className="advisory-metric-value" style={{ color }}>
            {advisory.etRate} {t?.mmDay || "mm/day"}
          </div>
        </div>
        <div className="advisory-metric">
          <div className="advisory-metric-label" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            {t?.confidence || "Confidence"}
          </div>
          <div className="advisory-metric-value" style={{ color }}>
            {advisory.confidence}%
          </div>
        </div>
      </div>

      {/* Recommendation */}
      <p
        style={{
          fontSize: 12,
          color: "var(--text-secondary)",
          lineHeight: 1.6,
          marginTop: 14,
        }}
      >
        {advisory.recommendation}
      </p>

      {/* Confidence Badge */}
      <div style={{ marginTop: 12 }}>
        <span
          className={`confidence-badge ${
            advisory.confidence >= 90 ? "high" : "medium"
          }`}
        >
          🎯 {advisory.confidence}% {t?.confidence || "Confidence"}
        </span>
      </div>
    </div>
  );
}
