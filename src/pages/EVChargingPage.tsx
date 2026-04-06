import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, BatteryCharging, MapPin, Navigation, Zap, Clock, Loader2 } from "lucide-react";
import "leaflet/dist/leaflet.css";

// Simulated EV stations near a default location
const defaultCenter: [number, number] = [28.4595, 77.0266]; // Gurugram

const generateStations = (lat: number, lng: number) => [
  { id: 1, name: "Sector 7 EV Hub", lat: lat + 0.008, lng: lng + 0.005, slots: 6, free: 2, distance: "1.2 km", type: "Fast Charging", price: "₹12/kWh" },
  { id: 2, name: "CyberCity Charge Point", lat: lat - 0.005, lng: lng + 0.012, slots: 4, free: 1, distance: "1.8 km", type: "Super Fast", price: "₹15/kWh" },
  { id: 3, name: "Green Valley Station", lat: lat + 0.015, lng: lng - 0.008, slots: 8, free: 5, distance: "2.4 km", type: "Standard", price: "₹8/kWh" },
  { id: 4, name: "Metro Mall EV Port", lat: lat - 0.012, lng: lng - 0.006, slots: 3, free: 0, distance: "2.9 km", type: "Fast Charging", price: "₹12/kWh" },
  { id: 5, name: "Solar Park Charger", lat: lat + 0.003, lng: lng + 0.018, slots: 10, free: 7, distance: "3.1 km", type: "Solar Powered", price: "₹6/kWh" },
  { id: 6, name: "Highway Express Charge", lat: lat + 0.02, lng: lng + 0.015, slots: 5, free: 3, distance: "4.0 km", type: "Ultra Fast", price: "₹18/kWh" },
];

const EVChargingPage = () => {
  const navigate = useNavigate();
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locating, setLocating] = useState(true);
  const [selectedStation, setSelectedStation] = useState<number | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  const center = userLocation || defaultCenter;
  const stations = generateStations(center[0], center[1]);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation([pos.coords.latitude, pos.coords.longitude]);
          setLocating(false);
        },
        () => {
          setLocating(false); // Use default location
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    } else {
      setLocating(false);
    }
  }, []);

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || locating) return;

    const initMap = async () => {
      const L = (await import("leaflet")).default;

      // Fix default icon issue
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      const map = L.map(mapRef.current!).setView(center, 14);
      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© OpenStreetMap contributors',
      }).addTo(map);

      // User location marker
      const userIcon = L.divIcon({
        html: '<div style="width:16px;height:16px;background:hsl(220,70%,55%);border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.3);"></div>',
        iconSize: [16, 16],
        className: "",
      });
      L.marker(center, { icon: userIcon }).addTo(map).bindPopup("📍 Your Location");

      // Station markers
      const evIcon = L.divIcon({
        html: '<div style="width:12px;height:12px;background:hsl(145,60%,45%);border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.2);"></div>',
        iconSize: [12, 12],
        className: "",
      });
      const evIconFull = L.divIcon({
        html: '<div style="width:12px;height:12px;background:hsl(0,72%,55%);border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.2);"></div>',
        iconSize: [12, 12],
        className: "",
      });

      stations.forEach((st) => {
        L.marker([st.lat, st.lng], { icon: st.free > 0 ? evIcon : evIconFull })
          .addTo(map)
          .bindPopup(`<b>${st.name}</b><br/>${st.free}/${st.slots} slots free<br/>${st.type}`)
          .on("click", () => setSelectedStation(st.id));
      });
    };

    initMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [locating, center]);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="card-pastel-peach rounded-2xl p-6 shadow-card mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[hsl(20,50%,82%)] flex items-center justify-center">
                <BatteryCharging className="w-7 h-7 text-[hsl(20,50%,30%)]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">EV Charging Stations</h1>
                <p className="text-sm opacity-70 flex items-center gap-1">
                  <Navigation className="w-3 h-3" />
                  {userLocation ? "Using your location" : "Using default location (Gurugram)"}
                </p>
              </div>
            </div>
            {locating && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" />
                Locating you...
              </div>
            )}
          </div>
        </div>

        {/* Map + Stations */}
        <div className="grid lg:grid-cols-5 gap-6 mb-6">
          {/* Map */}
          <div className="lg:col-span-3 bg-card rounded-2xl shadow-soft border border-border/50 overflow-hidden animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div ref={mapRef} className="w-full h-[400px]" />
          </div>

          {/* Station List */}
          <div className="lg:col-span-2 space-y-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-semibold text-foreground text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Nearby Stations ({stations.length})
            </h3>
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {stations.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setSelectedStation(st.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedStation === st.id
                      ? "border-primary/30 bg-primary/5 shadow-soft"
                      : "border-border/50 bg-card hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium text-foreground">{st.name}</p>
                      <p className="text-[11px] text-muted-foreground">{st.distance} · {st.type}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${
                      st.free > 0 ? "bg-status-good/10 text-status-good" : "bg-status-danger/10 text-status-danger"
                    }`}>
                      {st.free > 0 ? `${st.free} free` : "Full"}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1"><Zap className="w-3 h-3" />{st.price}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{st.slots} total slots</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EVChargingPage;
