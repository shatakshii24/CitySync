import { useNavigate } from "react-router-dom";
import { Wind, ShieldAlert, ChevronRight } from "lucide-react";

const AirQualityCard = () => {
  const navigate = useNavigate();
  const aqi = 180;

  const getAqiInfo = (value: number) => {
    if (value <= 50) return { label: "Good", color: "text-status-good", bg: "bg-status-good/10", suggestion: "Air quality is great. Enjoy outdoor activities!" };
    if (value <= 100) return { label: "Moderate", color: "text-status-warning", bg: "bg-status-warning/10", suggestion: "Air quality is acceptable." };
    return { label: "Poor", color: "text-status-danger", bg: "bg-status-danger/10", suggestion: "Air quality is poor. Consider staying indoors." };
  };
  const info = getAqiInfo(aqi);

  return (
    <div id="aqi-card" className="card-pastel-lavender rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in cursor-pointer group" style={{ animationDelay: "0.2s" }} onClick={() => navigate("/air-quality")}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[hsl(260,30%,83%)] flex items-center justify-center">
            <Wind className="w-5 h-5 text-[hsl(260,30%,30%)]" />
          </div>
          <div>
            <h3 className="font-semibold text-base">Air Quality</h3>
            <p className="text-xs opacity-70">City AQI Index</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${info.bg} ${info.color}`}>{info.label}</span>
          <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity" />
        </div>
      </div>

      <div className="flex items-center gap-4 mb-4">
        <div className={`text-4xl font-bold ${info.color}`}>{aqi}</div>
        <div className="text-sm opacity-70">
          <p>AQI Index</p>
          <p className="text-xs">Updated 5 min ago</p>
        </div>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-xl bg-card/50">
        <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-60" />
        <p className="text-xs leading-relaxed">{info.suggestion}</p>
      </div>
    </div>
  );
};

export default AirQualityCard;
