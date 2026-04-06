import { useNavigate } from "react-router-dom";
import { ArrowLeft, Car, Clock, Route, Star, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const routes = [
  { name: "MG Road → Cyber Hub", distance: "12 km", time: "18 min", congestion: 35, status: "Low", recommended: true },
  { name: "NH-48 Express", distance: "15 km", time: "25 min", congestion: 55, status: "Medium", recommended: false },
  { name: "Sohna Road", distance: "14 km", time: "32 min", congestion: 72, status: "High", recommended: false },
  { name: "Golf Course Ext.", distance: "11 km", time: "20 min", congestion: 42, status: "Medium", recommended: false },
];

const hourlyData = [
  { hour: "6AM", congestion: 20 }, { hour: "7AM", congestion: 35 }, { hour: "8AM", congestion: 65 },
  { hour: "9AM", congestion: 80 }, { hour: "10AM", congestion: 55 }, { hour: "11AM", congestion: 40 },
  { hour: "12PM", congestion: 45 }, { hour: "1PM", congestion: 50 }, { hour: "2PM", congestion: 42 },
  { hour: "3PM", congestion: 30 }, { hour: "4PM", congestion: 35 }, { hour: "5PM", congestion: 60 },
  { hour: "6PM", congestion: 85 }, { hour: "7PM", congestion: 75 }, { hour: "8PM", congestion: 50 },
  { hour: "9PM", congestion: 30 },
];

const getBarColor = (value: number) => {
  if (value <= 40) return "hsl(145, 60%, 45%)";
  if (value <= 65) return "hsl(40, 90%, 55%)";
  return "hsl(0, 72%, 55%)";
};

const statusColors: Record<string, string> = {
  Low: "text-status-good bg-status-good/10",
  Medium: "text-status-warning bg-status-warning/10",
  High: "text-status-danger bg-status-danger/10",
};

const TrafficPage = () => {
  const navigate = useNavigate();
  const bestRoute = routes.find((r) => r.recommended)!;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="card-pastel-green rounded-2xl p-6 shadow-card mb-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[hsl(145,35%,80%)] flex items-center justify-center">
              <Car className="w-7 h-7 text-[hsl(145,40%,25%)]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Traffic Status</h1>
              <p className="text-sm opacity-70">Real-time route comparison & analysis</p>
            </div>
          </div>
        </div>

        {/* Best Route Recommendation */}
        <div className="bg-status-good/5 border border-status-good/20 rounded-2xl p-5 mb-6 animate-slide-up flex items-start gap-3">
          <Star className="w-5 h-5 text-status-good flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground text-sm">Recommended Route</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              <span className="font-medium text-foreground">{bestRoute.name}</span> — {bestRoute.distance}, ~{bestRoute.time} with only {bestRoute.congestion}% congestion
            </p>
          </div>
        </div>

        {/* Route Comparison */}
        <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Route className="w-4 h-4 text-primary" />
            Route Comparison
          </h3>
          <div className="space-y-3">
            {routes.map((route, i) => (
              <div
                key={i}
                className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-colors ${
                  route.recommended ? "border-status-good/30 bg-status-good/5" : "border-border/50 hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center gap-3 mb-2 sm:mb-0">
                  {route.recommended && <Star className="w-4 h-4 text-status-good fill-status-good" />}
                  <div>
                    <p className="text-sm font-medium text-foreground">{route.name}</p>
                    <p className="text-xs text-muted-foreground">{route.distance} · ~{route.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full animate-progress"
                      style={{
                        "--progress-width": `${route.congestion}%`,
                        backgroundColor: getBarColor(route.congestion),
                      } as React.CSSProperties}
                    />
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${statusColors[route.status]}`}>
                    {route.congestion}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Traffic Chart */}
        <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Today's Traffic Pattern
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Congestion level throughout the day</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid hsl(220, 15%, 90%)", fontSize: 13 }}
                  formatter={(value: number) => [`${value}%`, "Congestion"]}
                />
                <Bar dataKey="congestion" radius={[4, 4, 0, 0]}>
                  {hourlyData.map((entry, i) => (
                    <Cell key={i} fill={getBarColor(entry.congestion)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-muted/50 mt-4">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">Best windows:</span> 3 – 5 PM and before 7 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficPage;
