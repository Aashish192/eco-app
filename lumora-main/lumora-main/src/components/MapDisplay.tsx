import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { LandUse } from '@/data/nepalGreenZones';

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapDisplayProps {
  greenZones: LandUse[];
  selectedZone: LandUse | null;
  onZoneSelect: (zone: LandUse) => void;
  selectedLandUse: string;
}

const MapDisplay: React.FC<MapDisplayProps> = ({
  greenZones,
  selectedZone,
  onZoneSelect,
  selectedLandUse
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map centered on Nepal
    const map = L.map(mapRef.current).setView([28.3949, 84.1240], 7);
    mapInstanceRef.current = map;

    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Cleanup function
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add markers for each green zone
    greenZones.forEach(zone => {
      const suitabilityScore = zone.suitability[selectedLandUse as keyof typeof zone.suitability] || 0;
      const bestLandUse = getBestLandUse(zone);
      const bestLandUseColor = getBestLandUseColor(zone);
      const bestLandUseIcon = getLandUseIcon(bestLandUse);
      
      // Create custom icon based on best land use type
      const icon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            width: 24px;
            height: 24px;
            background-color: ${bestLandUseColor};
            border: 2px solid white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 12px;
            font-weight: bold;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
            position: relative;
          ">
            ${bestLandUseIcon}
            <div style="
              position: absolute;
              bottom: -4px;
              right: -4px;
              width: 12px;
              height: 12px;
              background-color: ${getSuitabilityColor(suitabilityScore)};
              border: 1px solid white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 8px;
              font-weight: bold;
            ">
              ${Math.round(suitabilityScore)}
            </div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker(zone.coordinates, { icon })
        .addTo(mapInstanceRef.current!)
        .bindPopup(`
          <div style="min-width: 200px;">
            <h3 style="margin: 0 0 8px 0; color: #1f2937; font-size: 14px; font-weight: bold;">
              ${zone.name}
            </h3>
            <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
              <strong>District:</strong> ${zone.district}
            </p>
            <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
              <strong>Previous Use:</strong> ${zone.previousUse}
            </p>
            <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
              <strong>Current Status:</strong> ${zone.currentStatus}
            </p>
            <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
              <strong>Best Suited For:</strong> 
              <span style="color: ${bestLandUseColor}; font-weight: bold;">
                ${bestLandUse.charAt(0).toUpperCase() + bestLandUse.slice(1)} ${bestLandUseIcon}
              </span>
            </p>
            <p style="margin: 4px 0; font-size: 12px; color: #6b7280;">
              <strong>${selectedLandUse === 'all' ? 'Best' : selectedLandUse.charAt(0).toUpperCase() + selectedLandUse.slice(1)} Suitability:</strong> 
              <span style="color: ${getSuitabilityColor(suitabilityScore)}; font-weight: bold;">
                ${suitabilityScore}/100
              </span>
            </p>
            <button 
              onclick="window.selectZone('${zone.id}')"
              style="
                background: #10b981;
                color: white;
                border: none;
                padding: 6px 12px;
                border-radius: 4px;
                font-size: 12px;
                cursor: pointer;
                margin-top: 8px;
                width: 100%;
              "
            >
              View Details
            </button>
          </div>
        `);

      markersRef.current.push(marker);

      // Add click handler
      marker.on('click', () => {
        onZoneSelect(zone);
      });
    });

    // Fit map to show all markers
    if (greenZones.length > 0) {
      const group = new L.featureGroup(markersRef.current);
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
    }

  }, [greenZones, selectedLandUse, onZoneSelect]);

  // Highlight selected zone
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedZone) return;

    // Remove previous highlights
    markersRef.current.forEach(marker => {
      const icon = marker.getIcon() as L.DivIcon;
      if (icon.options.html) {
        const div = document.createElement('div');
        div.innerHTML = icon.options.html;
        const markerDiv = div.firstChild as HTMLElement;
        if (markerDiv) {
          markerDiv.style.transform = 'scale(1)';
          markerDiv.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
        }
      }
    });

    // Highlight selected zone
    const selectedMarker = markersRef.current.find(marker => {
      const latlng = marker.getLatLng();
      return latlng.lat === selectedZone.coordinates[0] && latlng.lng === selectedZone.coordinates[1];
    });

    if (selectedMarker) {
      const icon = selectedMarker.getIcon() as L.DivIcon;
      if (icon.options.html) {
        const div = document.createElement('div');
        div.innerHTML = icon.options.html;
        const markerDiv = div.firstChild as HTMLElement;
        if (markerDiv) {
          markerDiv.style.transform = 'scale(1.3)';
          markerDiv.style.boxShadow = '0 4px 8px rgba(0,0,0,0.5)';
        }
      }
    }
  }, [selectedZone]);

  // Add global function for popup button
  useEffect(() => {
    (window as any).selectZone = (zoneId: string) => {
      const zone = greenZones.find(z => z.id === zoneId);
      if (zone) {
        onZoneSelect(zone);
      }
    };

    return () => {
      delete (window as any).selectZone;
    };
  }, [greenZones, onZoneSelect]);

  const getSuitabilityColor = (score: number): string => {
    if (score >= 80) return '#22c55e'; // Green - Excellent
    if (score >= 60) return '#eab308'; // Yellow - Good
    if (score >= 40) return '#f97316'; // Orange - Moderate
    return '#ef4444'; // Red - Poor
  };

  const getBestLandUseColor = (zone: LandUse): string => {
    const scores = Object.values(zone.suitability);
    const maxScore = Math.max(...scores);
    const bestUse = Object.keys(zone.suitability).find(key => 
      zone.suitability[key as keyof typeof zone.suitability] === maxScore
    );
    
    switch (bestUse) {
      case 'agriculture': return '#22c55e'; // green
      case 'housing': return '#3b82f6'; // blue
      case 'industry': return '#8b5cf6'; // purple
      default: return '#6b7280'; // gray
    }
  };

  const getLandUseIcon = (type: string): string => {
    switch (type) {
      case 'agriculture': return '🌾';
      case 'housing': return '🏠';
      case 'industry': return '🏭';
      default: return '📍';
    }
  };

  const getBestLandUse = (zone: LandUse): string => {
    const scores = Object.values(zone.suitability);
    const maxScore = Math.max(...scores);
    const bestUse = Object.keys(zone.suitability).find(key => 
      zone.suitability[key as keyof typeof zone.suitability] === maxScore
    );
    return bestUse || 'agriculture';
  };

  return (
    <div className="relative w-full h-full min-h-[500px] rounded-lg overflow-hidden border border-primary/20">
      <div ref={mapRef} className="w-full h-full" />
      
      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg border border-gray-200 max-w-xs">
        <h4 className="text-sm font-semibold text-gray-800 mb-3">Map Legend</h4>
        
        {/* Land Use Types */}
        <div className="mb-3">
          <h5 className="text-xs font-medium text-gray-700 mb-2">Land Use Types</h5>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-xs">🌾</div>
              <span className="text-xs text-gray-700">Agriculture</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">🏠</div>
              <span className="text-xs text-gray-700">Housing</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs">🏭</div>
              <span className="text-xs text-gray-700">Industry</span>
            </div>
          </div>
        </div>

        {/* Suitability Scores */}
        <div>
          <h5 className="text-xs font-medium text-gray-700 mb-2">Suitability Score</h5>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-xs text-gray-700">80-100 (Excellent)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-xs text-gray-700">60-79 (Good)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-xs text-gray-700">40-59 (Moderate)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs text-gray-700">0-39 (Poor)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapDisplay; 