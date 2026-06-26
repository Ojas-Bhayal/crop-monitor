// Mock Data Engine for BAH 2026 Crop Monitoring Dashboard
// Region: Narmadapuram (Hoshangabad), Madhya Pradesh, India
// Center: ~22.75°N, 77.72°E

// ============================================================
// Farm Polygon GeoJSON Data (Narmadapuram agricultural belt)
// ============================================================

const farmPolygons = {
  farmA: {
    type: "Feature",
    properties: {
      id: "farm-a",
      name: "Tawa Command Area — Block 1",
      crop: "Soybean",
      area: "125 acres",
      owner: "Demo Farm A",
    },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [77.68, 22.78],
          [77.72, 22.78],
          [77.73, 22.76],
          [77.71, 22.74],
          [77.67, 22.74],
          [77.66, 22.76],
          [77.68, 22.78],
        ],
      ],
    },
  },
  farmB: {
    type: "Feature",
    properties: {
      id: "farm-b",
      name: "Narmada Canal — Block 7",
      crop: "Wheat",
      area: "90 acres",
      owner: "Demo Farm B",
    },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [77.74, 22.77],
          [77.78, 22.78],
          [77.79, 22.76],
          [77.78, 22.74],
          [77.75, 22.73],
          [77.73, 22.75],
          [77.74, 22.77],
        ],
      ],
    },
  },
  farmC: {
    type: "Feature",
    properties: {
      id: "farm-c",
      name: "Hoshangabad Tehsil — Block 3",
      crop: "Rice",
      area: "75 acres",
      owner: "Demo Farm C",
    },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [77.71, 22.72],
          [77.75, 22.73],
          [77.77, 22.71],
          [77.76, 22.69],
          [77.72, 22.68],
          [77.70, 22.70],
          [77.71, 22.72],
        ],
      ],
    },
  },
};

// ============================================================
// Sub-field polygons for crop type classification layer
// ============================================================

const cropClassificationPolygons = {
  scenarioA: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { crop: "Soybean", ndvi: 0.72, moisture: 0.68 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.68, 22.78],
              [77.70, 22.78],
              [77.71, 22.76],
              [77.69, 22.75],
              [77.67, 22.76],
              [77.68, 22.78],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Corn", ndvi: 0.65, moisture: 0.72 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.70, 22.78],
              [77.72, 22.78],
              [77.73, 22.76],
              [77.71, 22.76],
              [77.70, 22.78],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Wheat", ndvi: 0.58, moisture: 0.60 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.69, 22.75],
              [77.71, 22.76],
              [77.71, 22.74],
              [77.67, 22.74],
              [77.66, 22.76],
              [77.67, 22.76],
              [77.69, 22.75],
            ],
          ],
        },
      },
    ],
  },
  scenarioB: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { crop: "Wheat", ndvi: 0.45, moisture: 0.22 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.74, 22.77],
              [77.76, 22.78],
              [77.78, 22.76],
              [77.76, 22.75],
              [77.74, 22.76],
              [77.74, 22.77],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Wheat", ndvi: 0.38, moisture: 0.18 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.76, 22.78],
              [77.78, 22.78],
              [77.79, 22.76],
              [77.78, 22.76],
              [77.76, 22.78],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Gram", ndvi: 0.42, moisture: 0.25 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.75, 22.73],
              [77.78, 22.74],
              [77.78, 22.76],
              [77.76, 22.75],
              [77.74, 22.76],
              [77.73, 22.75],
              [77.75, 22.73],
            ],
          ],
        },
      },
    ],
  },
  scenarioC: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { crop: "Rice", ndvi: 0.62, moisture: 0.45 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.71, 22.72],
              [77.73, 22.72],
              [77.74, 22.71],
              [77.73, 22.70],
              [77.71, 22.70],
              [77.71, 22.72],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Rice", ndvi: 0.55, moisture: 0.40 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.73, 22.72],
              [77.75, 22.73],
              [77.77, 22.71],
              [77.74, 22.71],
              [77.73, 22.72],
            ],
          ],
        },
      },
      {
        type: "Feature",
        properties: { crop: "Soybean", ndvi: 0.68, moisture: 0.50 },
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [77.73, 22.70],
              [77.76, 22.69],
              [77.76, 22.71],
              [77.77, 22.71],
              [77.74, 22.71],
              [77.73, 22.70],
            ],
          ],
        },
      },
    ],
  },
};

// ============================================================
// Moisture stress polygon overlays (same geometry, stress values)
// ============================================================

const moistureStressPolygons = {
  scenarioA: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { stressLevel: 0.15, label: "Low Stress", soilMoisture: 68 },
        geometry: farmPolygons.farmA.geometry,
      },
    ],
  },
  scenarioB: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { stressLevel: 0.85, label: "Severe Stress", soilMoisture: 18 },
        geometry: farmPolygons.farmB.geometry,
      },
    ],
  },
  scenarioC: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { stressLevel: 0.50, label: "Moderate Stress", soilMoisture: 42 },
        geometry: farmPolygons.farmC.geometry,
      },
    ],
  },
};

// ============================================================
// Crop color mapping
// ============================================================

export const cropColors = {
  Soybean: "#10B981", // Emerald
  Wheat: "#F59E0B", // Amber
  Rice: "#06B6D4", // Cyan
  Corn: "#8B5CF6", // Violet
  Gram: "#EC4899", // Pink
  Cotton: "#F8FAFC", // White
  Sugarcane: "#A16207", // Brown
  default: "#6B7280", // Gray
};

// ============================================================
// Time-series NDVI + Moisture Data (16 weeks / 4 months)
// ============================================================

const timeSeriesData = {
  scenarioA: [
    { week: "W1", date: "Mar 1", ndvi: 0.12, moisture: 0.70, stage: "Emergence" },
    { week: "W2", date: "Mar 8", ndvi: 0.18, moisture: 0.72, stage: "Emergence" },
    { week: "W3", date: "Mar 15", ndvi: 0.25, moisture: 0.68, stage: "Emergence" },
    { week: "W4", date: "Mar 22", ndvi: 0.32, moisture: 0.65, stage: "Emergence" },
    { week: "W5", date: "Mar 29", ndvi: 0.40, moisture: 0.66, stage: "Vegetative" },
    { week: "W6", date: "Apr 5", ndvi: 0.50, moisture: 0.64, stage: "Vegetative" },
    { week: "W7", date: "Apr 12", ndvi: 0.58, moisture: 0.62, stage: "Vegetative" },
    { week: "W8", date: "Apr 19", ndvi: 0.65, moisture: 0.68, stage: "Vegetative" },
    { week: "W9", date: "Apr 26", ndvi: 0.72, moisture: 0.66, stage: "Vegetative" },
    { week: "W10", date: "May 3", ndvi: 0.78, moisture: 0.64, stage: "Flowering" },
    { week: "W11", date: "May 10", ndvi: 0.82, moisture: 0.62, stage: "Flowering" },
    { week: "W12", date: "May 17", ndvi: 0.80, moisture: 0.68, stage: "Flowering" },
    { week: "W13", date: "May 24", ndvi: 0.76, moisture: 0.66, stage: "Maturity" },
    { week: "W14", date: "May 31", ndvi: 0.70, moisture: 0.64, stage: "Maturity" },
    { week: "W15", date: "Jun 7", ndvi: 0.62, moisture: 0.60, stage: "Maturity" },
    { week: "W16", date: "Jun 14", ndvi: 0.55, moisture: 0.58, stage: "Maturity" },
  ],
  scenarioB: [
    { week: "W1", date: "Nov 1", ndvi: 0.10, moisture: 0.65, stage: "Emergence" },
    { week: "W2", date: "Nov 8", ndvi: 0.15, moisture: 0.60, stage: "Emergence" },
    { week: "W3", date: "Nov 15", ndvi: 0.22, moisture: 0.55, stage: "Emergence" },
    { week: "W4", date: "Nov 22", ndvi: 0.30, moisture: 0.50, stage: "Emergence" },
    { week: "W5", date: "Nov 29", ndvi: 0.38, moisture: 0.45, stage: "Vegetative" },
    { week: "W6", date: "Dec 6", ndvi: 0.48, moisture: 0.42, stage: "Vegetative" },
    { week: "W7", date: "Dec 13", ndvi: 0.55, moisture: 0.38, stage: "Vegetative" },
    { week: "W8", date: "Dec 20", ndvi: 0.60, moisture: 0.35, stage: "Vegetative" },
    { week: "W9", date: "Dec 27", ndvi: 0.58, moisture: 0.30, stage: "Flowering" },
    { week: "W10", date: "Jan 3", ndvi: 0.55, moisture: 0.28, stage: "Flowering" },
    { week: "W11", date: "Jan 10", ndvi: 0.50, moisture: 0.24, stage: "Flowering" },
    { week: "W12", date: "Jan 17", ndvi: 0.45, moisture: 0.22, stage: "Flowering" },
    { week: "W13", date: "Jan 24", ndvi: 0.40, moisture: 0.20, stage: "Maturity" },
    { week: "W14", date: "Jan 31", ndvi: 0.38, moisture: 0.18, stage: "Maturity" },
    { week: "W15", date: "Feb 7", ndvi: 0.35, moisture: 0.15, stage: "Maturity" },
    { week: "W16", date: "Feb 14", ndvi: 0.30, moisture: 0.12, stage: "Maturity" },
  ],
  scenarioC: [
    { week: "W1", date: "Jun 15", ndvi: 0.08, moisture: 0.75, stage: "Emergence" },
    { week: "W2", date: "Jun 22", ndvi: 0.14, moisture: 0.72, stage: "Emergence" },
    { week: "W3", date: "Jun 29", ndvi: 0.22, moisture: 0.68, stage: "Emergence" },
    { week: "W4", date: "Jul 6", ndvi: 0.30, moisture: 0.65, stage: "Vegetative" },
    { week: "W5", date: "Jul 13", ndvi: 0.42, moisture: 0.62, stage: "Vegetative" },
    { week: "W6", date: "Jul 20", ndvi: 0.52, moisture: 0.58, stage: "Vegetative" },
    { week: "W7", date: "Jul 27", ndvi: 0.60, moisture: 0.55, stage: "Vegetative" },
    { week: "W8", date: "Aug 3", ndvi: 0.68, moisture: 0.52, stage: "Vegetative" },
    { week: "W9", date: "Aug 10", ndvi: 0.74, moisture: 0.48, stage: "Flowering" },
    { week: "W10", date: "Aug 17", ndvi: 0.72, moisture: 0.45, stage: "Flowering" },
    { week: "W11", date: "Aug 24", ndvi: 0.68, moisture: 0.42, stage: "Flowering" },
    { week: "W12", date: "Aug 31", ndvi: 0.65, moisture: 0.45, stage: "Maturity" },
    { week: "W13", date: "Sep 7", ndvi: 0.60, moisture: 0.42, stage: "Maturity" },
    { week: "W14", date: "Sep 14", ndvi: 0.55, moisture: 0.40, stage: "Maturity" },
    { week: "W15", date: "Sep 21", ndvi: 0.48, moisture: 0.38, stage: "Maturity" },
    { week: "W16", date: "Sep 28", ndvi: 0.42, moisture: 0.35, stage: "Maturity" },
  ],
};

// ============================================================
// Weather Forecast Data (3-day)
// ============================================================

const weatherData = {
  scenarioA: [
    { day: "Today", icon: "sun", tempHigh: 34, tempLow: 22, precipitation: 5, humidity: 55 },
    { day: "Tomorrow", icon: "cloud-sun", tempHigh: 33, tempLow: 21, precipitation: 10, humidity: 58 },
    { day: "Day 3", icon: "sun", tempHigh: 35, tempLow: 23, precipitation: 0, humidity: 50 },
  ],
  scenarioB: [
    { day: "Today", icon: "sun", tempHigh: 38, tempLow: 20, precipitation: 0, humidity: 25 },
    { day: "Tomorrow", icon: "sun", tempHigh: 39, tempLow: 21, precipitation: 0, humidity: 22 },
    { day: "Day 3", icon: "sun", tempHigh: 40, tempLow: 22, precipitation: 0, humidity: 20 },
  ],
  scenarioC: [
    { day: "Today", icon: "cloud-sun", tempHigh: 32, tempLow: 24, precipitation: 30, humidity: 72 },
    { day: "Tomorrow", icon: "cloud-rain", tempHigh: 30, tempLow: 23, precipitation: 65, humidity: 80 },
    { day: "Day 3", icon: "cloud-rain", tempHigh: 29, tempLow: 22, precipitation: 70, humidity: 85 },
  ],
};

// ============================================================
// Irrigation Advisory Data
// ============================================================

const advisoryData = {
  scenarioA: {
    urgency: "low",
    title: "No Immediate Action Required",
    message: "Soil moisture levels are adequate. Continue monitoring — next assessment in 5 days.",
    soilMoisture: 68,
    daysSinceIrrigation: 3,
    etRate: 4.2,
    confidence: 92,
    recommendation: "Maintain current irrigation schedule. Soil moisture is within optimal range for Soybean at vegetative stage.",
  },
  scenarioB: {
    urgency: "high",
    title: "⚠️ Action Required: Irrigate Immediately",
    message: "Critical moisture deficit detected. Apply 15mm irrigation within 24 hours to prevent irreversible yield loss.",
    soilMoisture: 18,
    daysSinceIrrigation: 12,
    etRate: 6.8,
    confidence: 96,
    recommendation: "Severe moisture stress detected during flowering stage. Extended dry spell forecast — immediate deficit irrigation of 15mm recommended. Delay beyond 24 hours risks 25-40% yield reduction.",
  },
  scenarioC: {
    urgency: "moderate",
    title: "Schedule Irrigation in 3 Days",
    message: "Moderate stress detected but rain is forecast. Monitor precipitation — irrigate only if rainfall < 10mm.",
    soilMoisture: 42,
    daysSinceIrrigation: 7,
    etRate: 5.1,
    confidence: 84,
    recommendation: "Moderate moisture stress at maturity stage. Weather forecast shows 65-70% precipitation probability in next 48 hours. Hold irrigation — reassess after rainfall event. If cumulative rainfall < 10mm, apply 10mm supplemental irrigation.",
  },
};

// ============================================================
// Growth Stage Definitions
// ============================================================

export const growthStages = [
  { id: "emergence", label: "Emergence", weeks: [1, 2, 3, 4], color: "#A3E635" },
  { id: "vegetative", label: "Vegetative", weeks: [5, 6, 7, 8, 9], color: "#22C55E" },
  { id: "flowering", label: "Flowering", weeks: [10, 11, 12], color: "#F59E0B" },
  { id: "maturity", label: "Maturity", weeks: [13, 14, 15, 16], color: "#EF4444" },
];

// ============================================================
// Scenario Definitions
// ============================================================

export const scenarios = {
  scenarioA: {
    id: "scenarioA",
    label: "Scenario A — Low Stress",
    subtitle: "Soybean • Vegetative Stage • Healthy",
    farm: farmPolygons.farmA,
    cropClassification: cropClassificationPolygons.scenarioA,
    moistureStress: moistureStressPolygons.scenarioA,
    timeSeries: timeSeriesData.scenarioA,
    weather: weatherData.scenarioA,
    advisory: advisoryData.scenarioA,
    activeWeek: 9,
    mapCenter: [22.76, 77.70],
    mapZoom: 14,
  },
  scenarioB: {
    id: "scenarioB",
    label: "Scenario B — Severe Stress",
    subtitle: "Wheat • Flowering Stage • Critical",
    farm: farmPolygons.farmB,
    cropClassification: cropClassificationPolygons.scenarioB,
    moistureStress: moistureStressPolygons.scenarioB,
    timeSeries: timeSeriesData.scenarioB,
    weather: weatherData.scenarioB,
    advisory: advisoryData.scenarioB,
    activeWeek: 12,
    mapCenter: [22.755, 77.76],
    mapZoom: 14,
  },
  scenarioC: {
    id: "scenarioC",
    label: "Scenario C — Moderate Stress",
    subtitle: "Rice • Maturity Stage • Monitor",
    farm: farmPolygons.farmC,
    cropClassification: cropClassificationPolygons.scenarioC,
    moistureStress: moistureStressPolygons.scenarioC,
    timeSeries: timeSeriesData.scenarioC,
    weather: weatherData.scenarioC,
    advisory: advisoryData.scenarioC,
    activeWeek: 14,
    mapCenter: [22.705, 77.735],
    mapZoom: 14,
  },
};

// ============================================================
// Moisture stress color scale
// ============================================================

export function getMoistureStressColor(stressLevel) {
  // stressLevel: 0 = no stress (blue), 1 = severe stress (red)
  if (stressLevel <= 0.2) return "#1E40AF"; // Deep blue
  if (stressLevel <= 0.4) return "#0EA5E9"; // Sky blue
  if (stressLevel <= 0.6) return "#F59E0B"; // Amber
  if (stressLevel <= 0.8) return "#F97316"; // Orange
  return "#DC2626"; // Red
}

export function getMoistureStressGradient(stressLevel) {
  if (stressLevel <= 0.3) return { bg: "rgba(30, 64, 175, 0.55)", border: "#3B82F6" };
  if (stressLevel <= 0.6) return { bg: "rgba(245, 158, 11, 0.55)", border: "#F59E0B" };
  return { bg: "rgba(220, 38, 38, 0.55)", border: "#EF4444" };
}

export default scenarios;
