"use client";

import { useDashboard } from "@/context/DashboardContext";
import { Info } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  const { t } = useDashboard();
  if (!active || !payload || !payload.length) return null;

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-primary)",
        borderRadius: "var(--radius-md)",
        padding: "10px 14px",
        boxShadow: "var(--shadow-lg)",
      }}
    >
      <p
        style={{
          color: "var(--text-muted)",
          fontSize: 11,
          marginBottom: 6,
          fontWeight: 600,
        }}
      >
        {label}
      </p>
      {payload.map((entry) => (
        <p
          key={entry.dataKey}
          style={{
            color: entry.color,
            fontSize: 13,
            fontWeight: 500,
            margin: "2px 0",
          }}
        >
          {entry.dataKey === "ndvi" ? (t?.ndvi || "NDVI") : (t?.moisture || "Moisture")}:{" "}
          {entry.value.toFixed(2)}
        </p>
      ))}
    </div>
  );
}

export default function TimeSeriesChart() {
  const { currentScenario, selectedWeek, t } = useDashboard();
  const data = currentScenario.timeSeries;
  const nowDate = data[selectedWeek - 1]?.date;
  const cropName = currentScenario.farm.properties.crop;

  return (
    <div>
      <div style={{ marginBottom: 10 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            gap: "4px"
          }}
        >
          {t?.ndviMoistureTrend || "NDVI & Moisture Trend"}
          <span className="group relative flex items-center justify-center cursor-help">
            <Info size={12} style={{ color: "var(--text-muted)" }} />
            <span className="absolute bottom-full mb-2 hidden w-max max-w-[200px] whitespace-normal rounded bg-[var(--bg-card)] border border-[var(--border-primary)] px-2 py-1 text-xs font-medium text-[var(--text-primary)] shadow-lg group-hover:block z-[9999]">
              NDVI tracks vegetation health. Moisture tracks water stress.
            </span>
          </span>
        </div>
        <div
          style={{
            fontSize: 11,
            color: "var(--text-muted)",
            marginTop: 2,
          }}
        >
          {cropName} — {t?.growthCycle || "16-week growth cycle"}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 5, left: -10, bottom: 0 }}>
          <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="3 3" />
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: "var(--text-muted)" }}
            interval="preserveStartEnd"
          />
          <YAxis
            yAxisId="left"
            domain={[0, 1]}
            tick={{ fontSize: 10, fill: "#34d399" }}
            tickCount={6}
            axisLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            domain={[0, 1]}
            tick={{ fontSize: 10, fill: "#38bdf8" }}
            tickCount={6}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "var(--text-secondary)" }}
            formatter={(value) => t?.[value.toLowerCase()] || value}
          />
          {nowDate && (
            <ReferenceLine
              yAxisId="left"
              x={nowDate}
              stroke="#f59e0b"
              strokeDasharray="4 4"
              label={{
                value: t?.now || "Now",
                position: "top",
                fill: "#f59e0b",
                fontSize: 10,
                fontWeight: 600,
              }}
            />
          )}
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="ndvi"
            name="NDVI"
            stroke="#34d399"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#34d399" }}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="moisture"
            name="Moisture"
            stroke="#38bdf8"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: "#38bdf8" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
