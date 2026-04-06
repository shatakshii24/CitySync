import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Train, QrCode, RefreshCw, AlertTriangle, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const MetroPassCard = () => {
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();

  const passData = {
    name: "Monika Sharma",
    passType: "Monthly Metro Pass",
    expiryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    passId: "MTP-2035-04-8821",
  };

  const { daysLeft, status, statusColor, statusBg, statusLabel } = useMemo(() => {
    const now = new Date();
    const diff = passData.expiryDate.getTime() - now.getTime();
    const days = Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    if (days === 0) return { daysLeft: 0, status: "expired", statusColor: "text-status-danger", statusBg: "bg-status-danger/10", statusLabel: "Expired" };
    if (days <= 3) return { daysLeft: days, status: "expiring", statusColor: "text-status-warning", statusBg: "bg-status-warning/10", statusLabel: "Expiring Soon" };
    return { daysLeft: days, status: "active", statusColor: "text-status-good", statusBg: "bg-status-good/10", statusLabel: "Active" };
  }, []);

  return (
    <>
      <div id="metro-card" className="card-pastel-blue rounded-2xl p-6 shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in cursor-pointer group" onClick={() => navigate("/metro-pass")}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[hsl(210,50%,82%)] flex items-center justify-center">
              <Train className="w-5 h-5 text-[hsl(210,50%,30%)]" />
            </div>
            <div>
              <h3 className="font-semibold text-base">Metro Pass</h3>
              <p className="text-xs opacity-70">{passData.passId}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${statusBg} ${statusColor}`}>{statusLabel}</span>
            <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-70 transition-opacity" />
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Name</span>
            <span className="font-medium">{passData.name}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Type</span>
            <span className="font-medium">{passData.passType}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="opacity-70">Days Left</span>
            <span className={`font-semibold ${statusColor}`}>{daysLeft} days</span>
          </div>
        </div>

        {status !== "active" && (
          <div className={`flex items-center gap-2 p-3 rounded-xl mb-4 ${statusBg}`}>
            <AlertTriangle className={`w-4 h-4 flex-shrink-0 ${statusColor}`} />
            <p className={`text-xs font-medium ${statusColor}`}>
              {status === "expired" ? "Your metro pass has expired. Please renew." : `Your metro pass expires in ${daysLeft} day${daysLeft === 1 ? "" : "s"}!`}
            </p>
          </div>
        )}

        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[hsl(210,50%,82%)] hover:bg-[hsl(210,50%,75%)] text-sm font-medium transition-colors">
            <RefreshCw className="w-3.5 h-3.5" />
            Renew Pass
          </button>
          <button onClick={() => setShowQR(true)} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-card/80 hover:bg-card text-sm font-medium transition-colors">
            <QrCode className="w-3.5 h-3.5" />
            Show QR
          </button>
        </div>
      </div>

      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-center">Metro Pass QR Code</DialogTitle>
          </DialogHeader>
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
            <p className={`text-xs font-medium mt-1 ${statusColor}`}>{statusLabel}</p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MetroPassCard;
