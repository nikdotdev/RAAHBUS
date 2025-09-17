export default function CardStat({ title, value, subtitle }) {
  return (
    <div className="p-4 bg-white border border-slate-200 rounded-xl">
      <div className="text-sm text-slate-600">{title}</div>
      <div className="text-2xl font-semibold text-slate-900 mt-1">{value}</div>
      {subtitle && (
        <div className="text-xs text-slate-500 mt-1">{subtitle}</div>
      )}
    </div>
  );
}
