"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import L from "leaflet";
import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";
import { useDashboard } from "@/context/DashboardContext";
import { cropColors, getMoistureStressColor } from "@/data/mockData";
import MapLegend from "./MapLegend";
import DrawControls from "./DrawControls";
import bbox from "@turf/bbox";
import voronoi from "@turf/voronoi";
import { randomPoint } from "@turf/random";
import intersect from "@turf/intersect";
import { featureCollection } from "@turf/helpers";
import { useMemo } from "react";

// Fix Leaflet default icon paths for Next.js bundling
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// ── MapUpdater ─────────────────────────────────────────────
// Watches scenario changes and smoothly flies the map to the
// new center / zoom so the user never has to pan manually.
function MapUpdater() {
  const { currentScenario } = useDashboard();
  const map = useMap();

  useEffect(() => {
    if (currentScenario?.mapCenter && currentScenario?.mapZoom) {
      map.flyTo(currentScenario.mapCenter, currentScenario.mapZoom, {
        duration: 1.2,
      });
      // Clear any drawn polygons when scenario changes
      const layers = map.pm.getGeomanLayers();
      layers.forEach(layer => map.removeLayer(layer));
      // Re-fire pm:remove to trigger React state updates in DrawControls
      if (layers.length > 0) {
        map.fire('pm:remove');
      }
    }
  }, [currentScenario.mapCenter, currentScenario.mapZoom, map]);

  return null;
}

// ── PrintHandler ───────────────────────────────────────────
// Forces Leaflet to recalculate its container size when entering
// and exiting print mode, ensuring tiles load correctly in PDF.
function PrintHandler({ farmGeoJSON, setIsPrinting }) {
  const map = useMap();

  useEffect(() => {
    let originalCenter = null;
    let originalZoom = null;

    const prepareMapForPrint = () => {
      const container = map.getContainer();
      container.classList.remove('has-custom-aoi');
      container.style.width = '380px';
      container.style.height = '260px';
      map.invalidateSize({ animate: false });

      let bounds = null;
      // Ensure we only look at truly custom layers (drawn by the user).
      // Geoman returns ALL layers by default, including our default GeoJSON layers.
      // Default GeoJSON layers always have a 'feature' property. User-drawn layers do not.
      const layers = map.pm.getGeomanLayers().filter(layer => map.hasLayer(layer) && layer.isUserDrawn);
      
      if (layers.length > 0) {
        container.classList.add('has-custom-aoi');
        bounds = L.latLngBounds([]);
        layers.forEach((layer) => {
          if (layer.getBounds) {
            bounds.extend(layer.getBounds());
          }
        });
      }

      // If no custom AOI was drawn (or it was deleted), frame the default Farm AOI.
      // This ensures that even if the user panned far away, the print report 
      // will snap back to perfectly frame the default farm data.
      if (!bounds || !bounds.isValid()) {
        const farmLayer = L.geoJSON(farmGeoJSON);
        bounds = farmLayer.getBounds();
      }

      if (bounds && bounds.isValid()) {
        map.fitBounds(bounds, { animate: false, padding: [10, 10] });
      }
    };

    const handleTriggerPrint = () => {
      setIsPrinting(true);
      originalCenter = map.getCenter();
      originalZoom = map.getZoom();
      
      // Prepare the map layout specifically for the printed Grid cell
      prepareMapForPrint();

      // Give Leaflet enough time (2000ms) to fetch new Satellite tiles from Esri.
      // The default AOI often forces the map to zoom out (e.g. to zoom 14 or 13) 
      // to fit inside the small 380x260px print container. These lower zoom tiles 
      // are usually not cached in the browser, requiring more time to download.
      setTimeout(() => {
        window.print();
      }, 5000);
    };

    const handleBeforePrint = () => {
      // In case they press Ctrl+P instead of the button, we still prep the map.
      // Note: If they press Ctrl+P, tiles might still be black because we can't delay it.
      if (!originalCenter) {
        originalCenter = map.getCenter();
        originalZoom = map.getZoom();
      }
      prepareMapForPrint();
    };

    const handleAfterPrint = () => {
      setIsPrinting(false);
      const container = map.getContainer();
      container.style.width = '';
      container.style.height = '';
      container.classList.remove('has-custom-aoi');
      map.invalidateSize({ animate: false });
      
      if (originalCenter && originalZoom) {
        map.setView(originalCenter, originalZoom, { animate: false });
        originalCenter = null;
        originalZoom = null;
      }
    };

    window.addEventListener("trigger-print", handleTriggerPrint);
    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.removeEventListener("trigger-print", handleTriggerPrint);
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, [map, farmGeoJSON, setIsPrinting]);

  return null;
}

// ── Styles ─────────────────────────────────────────────────

const farmBoundaryStyle = {
  color: "#ffffff",
  weight: 2,
  dashArray: "8 4",
  fillOpacity: 0,
  opacity: 0.8,
  className: "default-aoi-layer",
};

function cropStyle(feature) {
  const crop = feature.properties.crop;
  return {
    fillColor: cropColors[crop] || cropColors.default,
    fillOpacity: 0.6,
    color: "#ffffff",
    weight: 1.5,
    opacity: 0.8,
    className: "default-aoi-layer",
  };
}

function moistureStyle(feature) {
  const stressLevel = feature.properties.stressLevel;
  return {
    fillColor: getMoistureStressColor(stressLevel),
    fillOpacity: 0.55,
    color: "#ffffff",
    weight: 1.5,
    opacity: 0.7,
    className: "default-aoi-layer",
  };
}

// ── Popup builders ─────────────────────────────────────────

function onEachCropFeature(feature, layer) {
  const { crop, ndvi, moisture } = feature.properties;
  layer.bindPopup(
    `<div style="font-family:Inter,sans-serif;font-size:13px;line-height:1.6">
      <strong style="font-size:14px">${crop}</strong><br/>
      NDVI: <strong>${ndvi}</strong><br/>
      Moisture: <strong>${(moisture * 100).toFixed(0)}%</strong>
    </div>`
  );
}

function onEachMoistureFeature(feature, layer) {
  const { label, stressLevel, soilMoisture } = feature.properties;
  layer.bindPopup(
    `<div style="font-family:Inter,sans-serif;font-size:13px;line-height:1.6">
      <strong style="font-size:14px">${label}</strong><br/>
      Stress Level: <strong>${(stressLevel * 100).toFixed(0)}%</strong><br/>
      Soil Moisture: <strong>${soilMoisture}%</strong>
    </div>`
  );
}

function onFarmFeature(feature, layer) {
  const { name, crop, area } = feature.properties;
  layer.bindPopup(
    `<div style="font-family:Inter,sans-serif;font-size:13px;line-height:1.6">
      <strong style="font-size:14px">${name}</strong><br/>
      Crop: <strong>${crop}</strong><br/>
      Area: <strong>${area}</strong>
    </div>`
  );
}

// ── MapViewer ──────────────────────────────────────────────

function OverlaysWrapper() {
  const overlayRef = useRef(null);
  useEffect(() => {
    if (overlayRef.current) {
      L.DomEvent.disableClickPropagation(overlayRef.current);
      L.DomEvent.disableScrollPropagation(overlayRef.current);
    }
  }, []);
  
  return (
    <div ref={overlayRef} className="map-overlays">
      <MapLegend />
      <DrawControls />
    </div>
  );
}

export default function MapViewer() {
  const { activeScenario, activeLayer, currentScenario, drawnPolygonsArea, customAOIGeoJSON } = useDashboard();
  const [isPrinting, setIsPrinting] = useState(false);
  const hasCustomAOI = drawnPolygonsArea > 0;

  const farmGeoJSON = {
    type: "FeatureCollection",
    features: [currentScenario.farm],
  };

  const customCropClassification = useMemo(() => {
    if (!customAOIGeoJSON) return null;
    const features = [];
    const crops = ["Wheat", "Corn", "Soybean", "Rice", "Gram"];
    customAOIGeoJSON.features.forEach(userPoly => {
      try {
        const box = bbox(userPoly);
        // Generate random points to act as farm field centroids
        const points = randomPoint(6, { bbox: box });
        const voronoiPolygons = voronoi(points, { bbox: box });
        
        if (voronoiPolygons && voronoiPolygons.features) {
          voronoiPolygons.features.forEach((cell, index) => {
            if (cell) {
              const intersected = intersect(featureCollection([userPoly, cell]));
              if (intersected) {
                intersected.properties = {
                  crop: crops[index % crops.length],
                  ndvi: (0.4 + Math.random() * 0.4).toFixed(2),
                  moisture: (0.4 + Math.random() * 0.4).toFixed(2)
                };
                features.push(intersected);
              }
            }
          });
        }
      } catch (err) { console.error("Turf Error:", err); }
    });
    return { type: "FeatureCollection", features };
  }, [customAOIGeoJSON]);

  const customMoistureStress = useMemo(() => {
    if (!customAOIGeoJSON) return null;
    const features = [];
    const levels = [
      { level: 0.15, label: "Low Stress" },
      { level: 0.32, label: "Moderate Stress" },
      { level: 0.85, label: "Severe Stress" }
    ];
    customAOIGeoJSON.features.forEach(userPoly => {
      try {
        const box = bbox(userPoly);
        const points = randomPoint(5, { bbox: box });
        const voronoiPolygons = voronoi(points, { bbox: box });
        
        if (voronoiPolygons && voronoiPolygons.features) {
          voronoiPolygons.features.forEach((cell, index) => {
            if (cell) {
              const intersected = intersect(featureCollection([userPoly, cell]));
              if (intersected) {
                const stress = levels[index % levels.length];
                intersected.properties = {
                  stressLevel: stress.level,
                  label: stress.label,
                  soilMoisture: Math.round(70 - stress.level * 60)
                };
                features.push(intersected);
              }
            }
          });
        }
      } catch (err) {}
    });
    return { type: "FeatureCollection", features };
  }, [customAOIGeoJSON]);

  return (
    <div className="map-container">
      <MapContainer
        center={currentScenario.mapCenter}
        zoom={currentScenario.mapZoom}
        zoomControl={true}
        style={{ height: "100%", width: "100%" }}
      >
        {/* ── Fly-to on scenario switch ── */}
        <MapUpdater />
        <PrintHandler farmGeoJSON={farmGeoJSON} setIsPrinting={setIsPrinting} />

        {/* ── Base satellite tile layer (Esri World Imagery) ── */}
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Tiles &copy; Esri"
          maxZoom={19}
        />

        {/* ── Crop Type Layer ── */}
        {!hasCustomAOI && activeLayer === "crop_type" && currentScenario.cropClassification && (
          <GeoJSON
            key={`crop-${activeScenario}-${activeLayer}`}
            data={currentScenario.cropClassification}
            style={cropStyle}
            onEachFeature={onEachCropFeature}
          />
        )}
        {hasCustomAOI && activeLayer === "crop_type" && customCropClassification && (
          <GeoJSON
            key={`custom-crop-${activeLayer}-${drawnPolygonsArea}`}
            data={customCropClassification}
            style={cropStyle}
            onEachFeature={onEachCropFeature}
          />
        )}

        {/* ── Moisture Stress Layer ── */}
        {!hasCustomAOI && activeLayer === "moisture_stress" && currentScenario.moistureStress && (
            <GeoJSON
              key={`moisture-${activeScenario}-${activeLayer}`}
              data={currentScenario.moistureStress}
              style={moistureStyle}
              onEachFeature={onEachMoistureFeature}
            />
        )}
        {hasCustomAOI && activeLayer === "moisture_stress" && customMoistureStress && (
          <GeoJSON
            key={`custom-moisture-${activeLayer}-${drawnPolygonsArea}`}
            data={customMoistureStress}
            style={moistureStyle}
            onEachFeature={onEachMoistureFeature}
          />
        )}

        {/* ── True Color / Custom AOI Outline ── */}
        {hasCustomAOI && activeLayer === "true_color" && customAOIGeoJSON && (
          <GeoJSON
            key={`custom-true-color-${drawnPolygonsArea}`}
            data={customAOIGeoJSON}
            style={{ color: '#3b82f6', fillColor: '#3b82f6', fillOpacity: 0.2, weight: 2 }}
          />
        )}

        {/* ── Farm Boundary (always visible unless custom AOI drawn) ── */}
        {!hasCustomAOI && (
          <GeoJSON
            key={`boundary-${activeScenario}`}
            data={farmGeoJSON}
            style={farmBoundaryStyle}
            onEachFeature={onFarmFeature}
          />
        )}
        
        {/* ── Overlays ── */}
        <OverlaysWrapper />
      </MapContainer>

      {/* ── Print Loading Overlay ── */}
      {isPrinting && (
        <div className="absolute inset-0 z-[9999] flex flex-col items-center justify-center print:hidden" style={{ background: "var(--bg-primary)" }}>
          <div className="animate-spin w-12 h-12 border-4 border-[var(--accent-blue)] border-t-transparent rounded-full mb-4"></div>
          <div style={{ color: "var(--text-primary)", fontSize: "16px", fontWeight: 600 }}>Preparing PDF Layout...</div>
          <div style={{ color: "var(--text-muted)", fontSize: "13px", marginTop: "8px" }}>Fetching high-resolution satellite tiles for printing</div>
        </div>
      )}
    </div>
  );
}
