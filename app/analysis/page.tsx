
import MetricCard from "@/components/MetricCard";

const metrics = [
  ["Hydration", 82, "Excellent"],
  ["Pores", 34, "Mild"],
  ["Redness", 21, "Minimal"],
  ["Comedones", 28, "Mild"],
  ["Hair Density", 76, "Good"]
] as const;

export default function AnalysisPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black text-hibared">AI Analysis Results</h1>
      <p className="text-gray-600">Clinical-style results with easy-to-read percentages.</p>
      <div className="grid md:grid-cols-2 gap-4">
        {metrics.map(([label, percent, severity]) => (
          <MetricCard key={label} label={label} percent={percent} severity={severity} />
        ))}
      </div>
    </div>
  );
}
