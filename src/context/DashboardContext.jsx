"use client";
/* eslint-disable react-hooks/set-state-in-effect */

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import scenarios from "@/data/mockData";
import { translations } from "@/data/translations";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [isMounted, setIsMounted] = useState(false);
  const [activeScenario, setActiveScenario] = useState("scenarioA");
  const [activeLayer, setActiveLayer] = useState("true_color");
  const [selectedWeek, setSelectedWeek] = useState(
    scenarios.scenarioA.activeWeek
  );

  // Localization
  const [language, setLanguage] = useState("en");

  // Custom AOI Area and Geometry
  const [drawnPolygonsArea, setDrawnPolygonsArea] = useState(0);
  const [customAOIGeoJSON, setCustomAOIGeoJSON] = useState(null);

  // Simulation Mode
  const [simulationMode, setSimulationMode] = useState(false);
  const [simTemp, setSimTemp] = useState(30);
  const [simRain, setSimRain] = useState(0);
  const [simMoisture, setSimMoisture] = useState(20);

  // Load from localStorage on mount
  useEffect(() => {
    const savedScenario = localStorage.getItem("activeScenario");
    const savedLayer = localStorage.getItem("activeLayer");
    const savedLanguage = localStorage.getItem("language");

    if (savedScenario && scenarios[savedScenario]) {
      setActiveScenario(savedScenario);
      setSelectedWeek(scenarios[savedScenario].activeWeek);
    }
    if (savedLayer) setActiveLayer(savedLayer);
    if (savedLanguage) setLanguage(savedLanguage);
    
    setIsMounted(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem("activeScenario", activeScenario);
    localStorage.setItem("activeLayer", activeLayer);
    localStorage.setItem("language", language);
  }, [activeScenario, activeLayer, language]);

  const currentScenario = scenarios[activeScenario];
  const t = translations[language];

  const switchScenario = useCallback(
    (scenarioId) => {
      setActiveScenario(scenarioId);
      setSelectedWeek(scenarios[scenarioId].activeWeek);
      setActiveLayer("true_color");
    },
    []
  );

  const currentGrowthStage = currentScenario.timeSeries[selectedWeek - 1]?.stage || "Vegetative";

  const value = {
    activeScenario,
    activeLayer,
    selectedWeek,
    currentScenario,
    currentGrowthStage,
    language,
    t,
    setLanguage,
    drawnPolygonsArea,
    setDrawnPolygonsArea,
    customAOIGeoJSON,
    setCustomAOIGeoJSON,
    simulationMode,
    setSimulationMode,
    simTemp,
    setSimTemp,
    simRain,
    setSimRain,
    simMoisture,
    setSimMoisture,
    switchScenario,
    setActiveLayer,
    setSelectedWeek,
  };

  if (!isMounted) {
    return null;
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }
  return context;
}
