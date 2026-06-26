"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap } from "react-leaflet";
import L from "leaflet";
import "@geoman-io/leaflet-geoman-free";
import "@geoman-io/leaflet-geoman-free/dist/leaflet-geoman.css";
import { useDashboard } from "@/context/DashboardContext";
import { cropColors, getMoistureStressColor } from "@/data/mockData";
import MapLegend from "./MapLegend";
import DrawControls from "./DrawControls";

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
function PrintHandler({ farmGeoJSON }) {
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
      const layers = map.pm.getGeomanLayers().filter(layer => map.hasLayer(layer) && !layer.feature);
      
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
      }, 2000);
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
  }, [map, farmGeoJSON]);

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
  const { activeScenario, activeLayer, currentScenario } = useDashboard();

  const farmGeoJSON = {
    type: "FeatureCollection",
    features: [currentScenario.farm],
  };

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
        <PrintHandler farmGeoJSON={farmGeoJSON} />

        {/* ── Base satellite tile layer (Esri World Imagery) ── */}
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="Tiles &copy; Esri"
          maxZoom={19}
        />

        {/* ── Crop Type Layer ── */}
        {activeLayer === "crop_type" && currentScenario.cropClassification && (
          <GeoJSON
            key={`crop-${activeScenario}-${activeLayer}`}
            data={currentScenario.cropClassification}
            style={cropStyle}
            onEachFeature={onEachCropFeature}
          />
        )}

        {/* ── Moisture Stress Layer ── */}
        {activeLayer === "moisture_stress" &&
          currentScenario.moistureStress && (
            <GeoJSON
              key={`moisture-${activeScenario}-${activeLayer}`}
              data={currentScenario.moistureStress}
              style={moistureStyle}
              onEachFeature={onEachMoistureFeature}
            />
          )}

        {/* ── Farm Boundary (always visible) ── */}
        <GeoJSON
          key={`boundary-${activeScenario}`}
          data={farmGeoJSON}
          style={farmBoundaryStyle}
          onEachFeature={onFarmFeature}
        />
        
        {/* ── Overlays ── */}
        <OverlaysWrapper />
      </MapContainer>
    </div>
  );
}
