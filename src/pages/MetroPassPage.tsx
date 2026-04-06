import { useNavigate } from "react-router-dom";
import { ArrowLeft, Train, QrCode, RefreshCw, Calendar, MapPin, Clock, CreditCard, History } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const recentTrips = [
  { from: "Sector 21", to: "Cyber Hub", date: "Apr 5, 2035", time: "9:15 AM", fare: "₹45" },
  { from: "Huda City", to: "Rajiv Chowk", date: "Apr 4, 2035", time: "8:30 AM", fare: "₹60" },
  { from: "MG Road", to: "Sector 21", date: "Apr 3, 2035", time: "6:45 PM", fare: "₹35" },
  { from: "Cyber Hub", to: "IFFCO Chowk", date: "Apr 2, 2035", time: "5:20 PM", fare: "₹25" },
  { from: "Rajiv Chowk", to: "Sector 21", date: "Apr 1, 2035", time: "7:00 PM", fare: "₹60" },
];

const MetroPassPage = () => {
  const navigate = useNavigate();
  const [showQR, setShowQR] = useState(false);

  const passData = {
    name: "Monika Sharma",
    passType: "Monthly Metro Pass",
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    passId: "MTP-2035-04-8821",
    zone: "Zone A – All Lines",
    purchaseDate: "Mar 7, 2035",
    totalTrips: 47,
    savedAmount: "₹1,240",
  };

  const daysLeft = Math.max(0, Math.ceil((passData.expiryDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Back */}
        <button onClick={() => navigate("/")} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </button>

        {/* Header Card */}
        <div className="card-pastel-blue rounded-2xl p-6 shadow-card mb-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[hsl(210,50%,82%)] flex items-center justify-center">
                <Train className="w-7 h-7 text-[hsl(210,50%,30%)]" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">Metro Pass</h1>
                <p className="text-sm opacity-70">{passData.passId}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[hsl(210,50%,82%)] hover:bg-[hsl(210,50%,75%)] text-sm font-medium transition-colors">
                <RefreshCw className="w-3.5 h-3.5" />
                Renew Pass
              </button>
              <button onClick={() => setShowQR(true)} className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-card/80 hover:bg-card text-sm font-medium transition-colors">
                <QrCode className="w-3.5 h-3.5" />
                Show QR
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Days Left", value: `${daysLeft}`, icon: Calendar, color: daysLeft <= 3 ? "text-status-warning" : "text-status-good" },
            { label: "Total Trips", value: passData.totalTrips.toString(), icon: MapPin, color: "text-primary" },
            { label: "Amount Saved", value: passData.savedAmount, icon: CreditCard, color: "text-status-good" },
            { label: "Zone", value: "A", icon: Train, color: "text-primary" },
          ].map((stat, i) => (
            <div key={i} className="bg-card rounded-2xl p-5 shadow-soft border border-border/50 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <stat.icon className="w-4 h-4 text-muted-foreground mb-2" />
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pass Details */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              Pass Details
            </h3>
            <div className="space-y-3">
              {[
                ["Name", passData.name],
                ["Pass Type", passData.passType],
                ["Zone Coverage", passData.zone],
                ["Purchased", passData.purchaseDate],
                ["Expires", passData.expiryDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Trips */}
          <div className="bg-card rounded-2xl p-6 shadow-soft border border-border/50 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <History className="w-4 h-4 text-primary" />
              Recent Trips
            </h3>
            <div className="space-y-3">
              {recentTrips.map((trip, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border/30 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{trip.from} → {trip.to}</p>
                    <p className="text-[11px] text-muted-foreground">{trip.date} · {trip.time}</p>
                  </div>
                  <span className="text-sm font-semibold text-foreground">{trip.fare}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader><DialogTitle className="text-center">Metro Pass QR Code</DialogTitle></DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="w-48 h-48 bg-foreground rounded-2xl p-3 mb-4">
              <div className="w-full h-full bg-card rounded-lg grid grid-cols-8 grid-rows-8 gap-0.5 p-2">
                {Array.from({ length: 64 }).map((_, i) => (
                  <div key={i} className={`rounded-[1px] ${Math.random() > 0.4 ? "bg-foreground" : "bg-transparent"}`} />
                ))}
              </div>
            </div>
            <p className="text-sm font-medium text-foreground">{passData.name}</p>
            <p className="text-xs text-muted-foreground">{passData.passId}</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MetroPassPage;
