import { useNavigate } from "react-router-dom";
import { BatteryCharging, MapPin, Zap, ChevronRight } from "lucide-react";

const EVChargingCard = () => {
  const navigate = useNavigate();
  const stations = { nearby: 8, available: 3 };

  return (
    <div id="ev-card" className="card-pastel-peach rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in cursor-pointer group" style={{ animationDelay: "0.3s" }} onClick={() => navigate("/ev-charging")}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[hsl(20,50%,82%)] flex items-center justify-center">
            <BatteryCharging className="w-5 h-5 text-[hsl(20,50%,30%)]" />
          </div>
          <div>
            <h3 className="font-semibold text-base">EV Charging</h3>
            <p className="text-xs opacity-70">Nearby stations</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-status-good/10 text-status-good">Available</span>
          <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 rounded-xl bg-card/50 text-center">
          <p className="text-2xl font-bold">{stations.nearby}</p>
          <p className="text-xs opacity-70">Stations Nearby</p>
        </div>
        <div className="p-3 rounded-xl bg-card/50 text-center">
          <p className="text-2xl font-bold text-status-good">{stations.available}</p>
          <p className="text-xs opacity-70">Slots Free</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-card/50">
        <Zap className="w-4 h-4 opacity-60" />
        <p className="text-xs"><span className="font-medium">Closest:</span> Sector 7 EV Hub – 1.2 km</p>
      </div>

      <button onClick={(e) => { e.stopPropagation(); navigate("/ev-charging"); }} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[hsl(20,50%,82%)] hover:bg-[hsl(20,50%,75%)] text-sm font-medium transition-colors">
        <MapPin className="w-3.5 h-3.5" />
        Find Nearest Station
      </button>
    </div>
  );
};

export default EVChargingCard;
