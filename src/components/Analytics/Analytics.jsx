"use client";

import { BarChart3, Download, Printer } from "lucide-react";
import GrowthStageBar from "./GrowthStageBar";
import TimeSeriesChart from "./TimeSeriesChart";
import AdvisoryCard from "./AdvisoryCard";
import WeatherWidget from "./WeatherWidget";
import { useDashboard } from "@/context/DashboardContext";

export default function Analytics() {
  const { t, currentScenario } = useDashboard();

  const handleExportCSV = () => {
    const data = currentScenario.timeSeries;
    const header = "Week,Date,GrowthStage,NDVI,MoistureStress\n";
    const rows = data.map(d => `"${d.week}","${d.date}","${d.stage}","${d.ndvi}","${d.moisture}"`).join("\n");
    const csv = header + rows;
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `crop_report_${currentScenario.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintPDF = () => {
    // Instead of printing immediately, dispatch a custom event.
    // This allows the MapViewer to resize and fetch new satellite tiles
    // before the synchronous window.print() freezes the browser.
    window.dispatchEvent(new Event("trigger-print"));
  };

  return (
    <div className="analytics-panel print:w-full">
      {/* Panel Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: 12,
          borderBottom: "1px solid var(--border-primary)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "var(--radius-sm)",
              background: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <BarChart3 size={16} color="var(--bg-primary)" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>
              {t?.analytics || "Analytics & Insights"}
            </div>
            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>
              Real-time crop intelligence
            </div>
          </div>
        </div>

        {/* Export Buttons */}
        <div style={{ display: "flex", gap: "6px" }}>
          <button 
            className="icon-btn" 
            onClick={handleExportCSV} 
            title={t?.downloadCSV || "Download CSV"}
            style={{ background: "transparent", border: "1px solid var(--border-color)", borderRadius: "6px", padding: "6px", cursor: "pointer", color: "var(--text-secondary)" }}
          >
            <Download size={14} />
          </button>
          <button 
            className="icon-btn" 
            onClick={handlePrintPDF} 
            title={t?.printPDF || "Print PDF"}
            style={{ background: "transparent", border: "1px solid var(--border-color)", borderRadius: "6px", padding: "6px", cursor: "pointer", color: "var(--text-secondary)" }}
          >
            <Printer size={14} />
          </button>
        </div>
      </div>

      {/* Growth Stage */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">{t?.cropStage || "Growth Stage"}</div>
        <GrowthStageBar />
      </div>

      {/* Time Series Chart */}
      <div className="sidebar-section">
        <TimeSeriesChart />
      </div>

      {/* Advisory */}
      <div className="sidebar-section" style={{ padding: 0, border: "none", background: "transparent" }}>
        <div className="sidebar-section-title" style={{ padding: "0 0 10px 0" }}>
          {t?.irrigationAdvisory || "Irrigation Advisory"}
        </div>
        <AdvisoryCard />
      </div>

      {/* Weather */}
      <div className="sidebar-section" style={{ width: "100%" }}>
        <div className="sidebar-section-title">{t?.weatherForecast || "3-Day Forecast"}</div>
        <WeatherWidget />
      </div>
    </div>
  );
}
