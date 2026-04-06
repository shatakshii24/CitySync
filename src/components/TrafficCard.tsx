import { useNavigate } from "react-router-dom";
import { Car, Clock, ChevronRight } from "lucide-react";

const TrafficCard = () => {
  const navigate = useNavigate();
  const trafficLevel = "Medium";
  const trafficPercent = 55;

  const levelConfig: Record<string, { color: string; bg: string; barColor: string }> = {
    Low: { color: "text-status-good", bg: "bg-status-good/10", barColor: "bg-status-good" },
    Medium: { color: "text-status-warning", bg: "bg-status-warning/10", barColor: "bg-status-warning" },
    High: { color: "text-status-danger", bg: "bg-status-danger/10", barColor: "bg-status-danger" },
  };
  const config = levelConfig[trafficLevel];

  return (
    <div id="traffic-card" className="card-pastel-green rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in cursor-pointer group" style={{ animationDelay: "0.1s" }} onClick={() => navigate("/traffic")}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[hsl(145,35%,80%)] flex items-center justify-center">
            <Car className="w-5 h-5 text-[hsl(145,40%,25%)]" />
          </div>
          <div>
            <h3 className="font-semibold text-base">Traffic Status</h3>
            <p className="text-xs opacity-70">Real-time city data</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${config.bg} ${config.color}`}>{trafficLevel}</span>
          <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity" />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="opacity-70">Congestion Level</span>
          <span className={`font-semibold ${config.color}`}>{trafficPercent}%</span>
        </div>
        <div className="w-full h-2.5 bg-card/50 rounded-full overflow-hidden">
          <div className={`h-full rounded-full ${config.barColor} animate-progress`} style={{ "--progress-width": `${trafficPercent}%` } as React.CSSProperties} />
        </div>
      </div>

      <div className="flex items-center gap-2 p-3 rounded-xl bg-card/50">
        <Clock className="w-4 h-4 opacity-60" />
        <p className="text-xs"><span className="font-medium">Best time to travel:</span> 3 – 5 PM today</p>
      </div>
    </div>
  );
};

export default TrafficCard;
