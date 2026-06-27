"use client";

import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import { area as turfArea } from "@turf/area";
import { useDashboard } from "@/context/DashboardContext";
import { cropColors, getMoistureStressColor } from "@/data/mockData";

export default function DrawControls() {
  const [isActive, setIsActive] = useState(false);
  const [hasLayers, setHasLayers] = useState(false);
  const map = useMap();
  const { currentGrowthStage, activeLayer, t, setDrawnPolygonsArea, setCustomAOIGeoJSON } = useDashboard();

  useEffect(() => {
    if (!map) return;
    
    let pathOptions = {
      color: '#3b82f6',
      fillOpacity: 0,
      weight: 2,
    };

    map.pm.setGlobalOptions({
      pathOptions: pathOptions,
    });
    
    const handleModeChange = (e) => setIsActive(e.enabled);
    
    const handleCreate = (e) => {
      e.layer.isUserDrawn = true;
      // Delay slightly to ensure layer is fully integrated in leaflet before extracting
      setTimeout(() => updateLayers(), 50);
    };

    const updateLayers = () => {
      const remainingLayers = map.pm.getGeomanLayers().filter(l => l.isUserDrawn);
      setHasLayers(remainingLayers.length > 0);
      
      if (remainingLayers.length === 0) {
        setDrawnPolygonsArea(0);
        setCustomAOIGeoJSON(null);
      } else {
        const features = [];
        let totalArea = 0;
        remainingLayers.forEach(layer => {
          try {
             const geo = layer.toGeoJSON();
             features.push(geo);
             totalArea += turfArea(geo) / 10000;
          } catch(err) {}
        });
        setDrawnPolygonsArea(totalArea);
        setCustomAOIGeoJSON({
          type: "FeatureCollection",
          features: features
        });
      }
    };
    
    map.on('pm:globaldrawmodechanged', handleModeChange);
    map.on('pm:create', handleCreate);
    map.on('pm:remove', updateLayers);
    
    // Initial check
    updateLayers();
    
    return () => {
      map.off('pm:globaldrawmodechanged', handleModeChange);
      map.off('pm:create', handleCreate);
      map.off('pm:remove', updateLayers);
    };
  }, [map, currentGrowthStage, activeLayer, setDrawnPolygonsArea, setCustomAOIGeoJSON]);

  const toggleDraw = () => {
    if (isActive) {
      map.pm.disableDraw();
    } else {
      map.pm.enableDraw('Polygon');
    }
  };

  const clearDrawings = () => {
    const layers = map.pm.getGeomanLayers();
    layers.forEach(layer => map.removeLayer(layer));
    setHasLayers(false);
    setDrawnPolygonsArea(0);
    setCustomAOIGeoJSON(null);
    if (isActive) map.pm.disableDraw();
  };

  return (
    <div className="draw-controls-container">
      <button
        className={`draw-btn${isActive ? " active" : ""}`}
        onClick={toggleDraw}
        title={t?.drawCustomAOI || "Draw Area of Interest"}
      >
        <Pencil size={14} />
        <span>{isActive ? "Cancel Draw" : (t?.drawCustomAOI || "Draw AOI")}</span>
      </button>
      
      {hasLayers && (
        <button className="draw-btn" onClick={clearDrawings} title={t?.clearAOI || "Clear Drawings"}>
          {t?.clearAOI || "Clear"}
        </button>
      )}
    </div>
  );
}
