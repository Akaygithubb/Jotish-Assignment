import { useEffect, useMemo, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Employee, employeeDataset, cityCoordinates } from "@/data/employees";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix leaflet default marker icons
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

const createCustomIcon = (color: string) =>
  L.divIcon({
    className: "custom-marker",
    html: `<div style="
      width: 32px; height: 32px; border-radius: 50% 50% 50% 0;
      background: ${color}; transform: rotate(-45deg);
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3); border: 2px solid white;
    "><div style="width: 8px; height: 8px; background: white; border-radius: 50%; transform: rotate(45deg);"></div></div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

const markerColors = [
  "hsl(174, 72%, 40%)",
  "hsl(16, 85%, 62%)",
  "hsl(45, 93%, 58%)",
  "hsl(200, 80%, 50%)",
  "hsl(280, 70%, 55%)",
];

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

const MapView = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const employees = (location.state?.employees as Employee[]) || employeeDataset;
  const employeesWithCoords = useMemo(
    () => employees.filter((e) => e.city && cityCoordinates[e.city]),
    [employees]
  );

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: true,
    }).setView([22.5, 78.5], 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapRef.current = map;
    markersLayerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const markerLayer = markersLayerRef.current;
    if (!map || !markerLayer) return;

    markerLayer.clearLayers();
    const bounds: L.LatLngTuple[] = [];

    employeesWithCoords.forEach((emp, i) => {
      const coords = cityCoordinates[emp.city!];
      bounds.push(coords);

      const popupHtml = `
        <div style="font-family: 'Space Grotesk', sans-serif; min-width: 160px;">
          <strong style="font-size: 14px;">${escapeHtml(emp.employee_name || "Unknown")}</strong><br />
          <span style="color: #666; font-size: 12px;">${escapeHtml(emp.city || "Unknown City")}</span><br />
          <span style="color: #666; font-size: 12px;">${escapeHtml(emp.department || "General")}</span><br />
          <span style="color: hsl(174, 72%, 40%); font-weight: 600; font-size: 13px;">₹${(emp.employee_salary ?? 0).toLocaleString()}</span>
        </div>
      `;

      L.marker(coords, { icon: createCustomIcon(markerColors[i % markerColors.length]) })
        .bindPopup(popupHtml)
        .addTo(markerLayer);
    });

    if (bounds.length === 1) {
      map.setView(bounds[0], 7);
    } else if (bounds.length > 1) {
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [employeesWithCoords]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-[1000] glass border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/employees")}
            className="p-2 rounded-xl hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </motion.button>
          <h1 className="text-xl font-bold font-display text-foreground">Employee Locations</h1>
          <span className="text-sm text-muted-foreground ml-auto">
            {employeesWithCoords.length} locations
          </span>
        </div>
      </header>

      <div className="flex-1 relative">
        <div
          ref={mapContainerRef}
          className="z-0"
          style={{ height: "100%", width: "100%", minHeight: "calc(100vh - 60px)" }}
        />
      </div>
    </div>
  );
};

export default MapView;
