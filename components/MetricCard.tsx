
export default function MetricCard({
  label,
  percent,
  severity
}: {
  label: string;
  percent: number;
  severity: string;
}) {
  return (
    <div className="card">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-lg">{label}</h3>
          <p className="text-sm text-gray-500">{severity}</p>
        </div>
        <div className="text-3xl font-black text-hibared">{percent}%</div>
      </div>
    </div>
  );
}
