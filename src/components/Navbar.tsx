import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Bell, User, Zap, Menu, X, Home, Train, Car, Wind, BatteryCharging, Brain, Settings, LogOut, ChevronRight } from "lucide-react";

interface Alert {
  id: number;
  message: string;
  type: "warning" | "danger" | "info";
  time: string;
}

const defaultAlerts: Alert[] = [
  { id: 1, message: "Heavy traffic detected on MG Road", type: "danger", time: "2 min ago" },
  { id: 2, message: "Metro pass expiring in 2 days", type: "warning", time: "10 min ago" },
  { id: 3, message: "Air quality index dropped to Poor", type: "danger", time: "25 min ago" },
  { id: 4, message: "EV Station at Sector 7 has 2 slots free", type: "info", time: "1 hr ago" },
];

const navItems = [
  { label: "Dashboard", icon: Home, path: "/" },
  { label: "Metro Pass", icon: Train, path: "/metro-pass" },
  { label: "Traffic Status", icon: Car, path: "/traffic" },
  { label: "Air Quality", icon: Wind, path: "/air-quality" },
  { label: "EV Charging", icon: BatteryCharging, path: "/ev-charging" },
  { label: "Predictions", icon: Brain, path: "/#predictions" },
];

const Navbar = () => {
  const [showAlerts, setShowAlerts] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [alerts] = useState<Alert[]>(defaultAlerts);
  const navigate = useNavigate();
  const location = useLocation();

  const typeColors: Record<string, string> = {
    danger: "bg-status-danger/10 text-status-danger",
    warning: "bg-status-warning/10 text-status-warning",
    info: "bg-primary/10 text-primary",
  };

  const handleNavClick = (path: string) => {
    setSidebarOpen(false);
    if (path.startsWith("/#")) {
      navigate("/");
      setTimeout(() => {
        document.getElementById(path.replace("/#", ""))?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      navigate(path);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              {/* Hamburger */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-xl hover:bg-secondary transition-colors"
              >
                <Menu className="w-5 h-5 text-foreground" />
              </button>
              <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate("/")}>
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="w-4.5 h-4.5 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground leading-tight">CitySync 2035</h1>
                  <p className="text-[11px] text-muted-foreground leading-none">Intelligent Citizen Dashboard</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowAlerts(!showAlerts)}
                  className="relative p-2.5 rounded-xl bg-secondary hover:bg-muted transition-colors"
                >
                  <Bell className="w-[18px] h-[18px] text-muted-foreground" />
                  {alerts.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-status-danger rounded-full animate-pulse-soft" />
                  )}
                </button>

                {showAlerts && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowAlerts(false)} />
                    <div className="absolute right-0 top-full mt-2 w-80 bg-card rounded-2xl shadow-elevated border border-border z-50 animate-scale-in overflow-hidden">
                      <div className="p-4 border-b border-border">
                        <h3 className="font-semibold text-foreground text-sm">Smart Alerts</h3>
                        <p className="text-xs text-muted-foreground">{alerts.length} active notifications</p>
                      </div>
                      <div className="max-h-72 overflow-y-auto">
                        {alerts.map((alert) => (
                          <div key={alert.id} className="px-4 py-3 border-b border-border/50 last:border-0 hover:bg-muted/50 transition-colors">
                            <div className="flex items-start gap-2.5">
                              <span className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-medium ${typeColors[alert.type]}`}>
                                {alert.type === "danger" ? "!" : alert.type === "warning" ? "⚠" : "i"}
                              </span>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-foreground">{alert.message}</p>
                                <p className="text-[11px] text-muted-foreground mt-0.5">{alert.time}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* User Profile (small) */}
              <div className="flex items-center gap-2.5 pl-3 border-l border-border">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-foreground leading-tight">Monika</p>
                  <p className="text-[11px] text-muted-foreground leading-none">CS-20350412</p>
                </div>
                <div className="w-9 h-9 rounded-xl bg-pastel-lavender flex items-center justify-center">
                  <User className="w-4 h-4 text-accent-foreground" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-[60] flex">
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-72 max-w-[80vw] bg-card shadow-elevated flex flex-col animate-slide-in-left h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Zap className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">CitySync</span>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            </div>

            {/* Profile Card */}
            <div className="p-5 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-pastel-lavender flex items-center justify-center">
                  <User className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Monika Sharma</p>
                  <p className="text-xs text-muted-foreground">Citizen ID: CS-20350412</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-status-good/10 text-status-good text-[10px] font-medium">
                    Verified Citizen
                  </span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto p-3">
              <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Navigation</p>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors mb-0.5 ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <item.icon className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                  </button>
                );
              })}

              <div className="my-3 border-t border-border" />
              <p className="px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Account</p>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-foreground hover:bg-muted transition-colors mb-0.5">
                <Settings className="w-4 h-4" />
                <span className="flex-1 text-left">Settings</span>
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-status-danger hover:bg-status-danger/5 transition-colors">
                <LogOut className="w-4 h-4" />
                <span className="flex-1 text-left">Sign Out</span>
              </button>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border">
              <p className="text-[10px] text-muted-foreground text-center">CitySync 2035 v1.0</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
