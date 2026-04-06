import { Brain, TrendingUp, Clock, Wind } from "lucide-react";

const predictions = [
  {
    icon: TrendingUp,
    title: "Traffic Surge Expected",
    description: "Traffic will increase by 40% around 6 PM on major routes",
    time: "In 3 hours",
    confidence: 87,
  },
  {
    icon: Wind,
    title: "Air Quality Declining",
    description: "AQI expected to worsen to 220 in the next 2 hours",
    time: "In 2 hours",
    confidence: 74,
  },
  {
    icon: Clock,
    title: "Optimal Travel Window",
    description: "Best time to commute today is between 3 – 5 PM",
    time: "Upcoming",
    confidence: 92,
  },
];

const PredictiveInsights = () => {
  return (
    <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold text-foreground">Predictive Insights</h2>
        <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-[10px] font-medium">AI</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {predictions.map((pred, i) => (
          <div
            key={i}
            className="bg-card rounded-2xl p-5 shadow-soft hover:shadow-card transition-all duration-300 border border-border/50 animate-slide-up"
            style={{ animationDelay: `${0.5 + i * 0.1}s` }}
          >
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <pred.icon className="w-4 h-4 text-primary" />
              </div>
              <span className="text-[11px] text-muted-foreground">{pred.time}</span>
            </div>
            <h4 className="text-sm font-semibold text-foreground mb-1">{pred.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-3">{pred.description}</p>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary/60 rounded-full animate-progress"
                  style={{ "--progress-width": `${pred.confidence}%` } as React.CSSProperties}
                />
              </div>
              <span className="text-[10px] text-muted-foreground font-medium">{pred.confidence}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PredictiveInsights;
