import Navbar from "@/components/Navbar";
import MetroPassCard from "@/components/MetroPassCard";
import TrafficCard from "@/components/TrafficCard";
import AirQualityCard from "@/components/AirQualityCard";
import EVChargingCard from "@/components/EVChargingCard";
import PredictiveInsights from "@/components/PredictiveInsights";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Greeting */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl font-bold text-foreground">Good afternoon, Monika 👋</h2>
          <p className="text-sm text-muted-foreground mt-1">Here's your city at a glance — April 6, 2035</p>
        </div>

        {/* Main Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <MetroPassCard />
          <TrafficCard />
          <AirQualityCard />
          <EVChargingCard />
        </div>

        {/* Predictive Insights */}
        <div id="predictions">
          <PredictiveInsights />
        </div>
      </main>
    </div>
  );
};

export default Index;
