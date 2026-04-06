import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Wind, ShieldAlert, TrendingDown, Calendar } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const weeklyData = [
  { day: "Mon", aqi: 120 }, { day: "Tue", aqi: 145 }, { day: "Wed", aqi: 160 },
  { day: "Thu", aqi: 135 }, { day: "Fri", aqi: 180 }, { day: "Sat", aqi: 155 },
  { day: "Sun", aqi: 170 },
];

const monthlyData = [
  { week: "Week 1", aqi: 95 }, { week: "Week 2", aqi: 130 },
  { week: "Week 3", aqi: 165 }, { week: "Week 4", aqi: 150 },
];

const hourlyToday = [
  { time: "6AM", aqi: 110 }, { time: "8AM", aqi: 140 }, { time: "10AM", aqi: 160 },
  { time: "12PM", aqi: 175 }, { time: "2PM", aqi: 180 }, { time: "4PM", aqi: 170 },
  { time: "6PM", aqi: 190 }, { time: "8PM", aqi: 165 },
];

const getAqiColor = (v: number) => {
  if (v <= 50) return "text-status-good";
  if (v <= 100) return "text-status-warning";
  return "text-status-danger";
};

const AirQualityPage = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<"weekly" | "monthly">("weekly");
  const aqi = 180;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="card-pastel-lavender rounded-2xl p-6 shadow-card mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[hsl(260,30%,83%)] flex items-center justify-center">
                <Wind className="w-7 h-7 text-[hsl(260,30%,30%)]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Air Quality</h1>
                <p className="text-sm opacity-70">Detailed AQI analysis & trends</p>
              </div>
            </div>
            <div className={`text-center px-6 py-3 rounded-2xl bg-card/60 ${getAqiColor(aqi)}`}>
              <p className="text-4xl font-bold">{aqi}</p>
              <p className="text-xs opacity-70">Current AQI</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Today's Avg", value: "165", trend: "↑ 12%" },
            { label: "PM2.5", value: "85 µg/m³", trend: "High" },
            { label: "PM10", value: "120 µg/m³", trend: "Moderate" },
            { label: "O₃", value: "45 ppb", trend: "Normal" },
          ].map((stat, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 shadow-soft border border-border/50 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-foreground">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.trend}</p>
            </div>
          ))}
        </div>

        {/* Today's Trend */}
        <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h3 className="font-semibold text-foreground mb-1 flex items-center gap-2">
            <TrendingDown className="w-4 h-4 text-primary" />
            Today's AQI Trend
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Hourly readings</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hourlyToday}>
                <defs>
                  <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(260, 40%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(260, 40%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} domain={[0, 250]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220, 15%, 90%)", fontSize: 13 }} />
                <Area type="monotone" dataKey="aqi" stroke="hsl(260, 40%, 55%)" fill="url(#aqiGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly / Monthly Toggle */}
        <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 mb-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Historical Data
            </h3>
            <div className="flex bg-muted rounded-xl p-1">
              <button onClick={() => setView("weekly")} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${view === "weekly" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
                Weekly
              </button>
              <button onClick={() => setView("monthly")} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${view === "monthly" ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
                Monthly
              </button>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={view === "weekly" ? weeklyData : monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" />
                <XAxis dataKey={view === "weekly" ? "day" : "week"} tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 10%, 50%)" }} domain={[0, 250]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(220, 15%, 90%)", fontSize: 13 }} />
                <Line type="monotone" dataKey="aqi" stroke="hsl(260, 40%, 55%)" strokeWidth={2.5} dot={{ fill: "hsl(260, 40%, 55%)", r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health Advisory */}
        <div className="bg-status-danger/5 border border-status-danger/20 rounded-2xl p-5 animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-status-danger flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">Health Advisory</h3>
              <ul className="text-xs text-muted-foreground space-y-1 list-disc list-inside">
                <li>Avoid outdoor exercise between 12 PM – 6 PM</li>
                <li>Use N95 masks if you must go outside</li>
                <li>Keep windows closed and use air purifiers</li>
                <li>Children and elderly should stay indoors</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AirQualityPage;
