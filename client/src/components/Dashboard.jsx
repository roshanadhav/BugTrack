import { Bug, CircleDot, Loader, CheckCircle2 } from 'lucide-react';

const CARDS = [
  { key: 'total', label: 'Total bugs', icon: Bug, tone: 'bg-gray-100 text-gray-700' },
  { key: 'open', label: 'Open bugs', icon: CircleDot, tone: 'bg-rose-50 text-rose-600' },
  { key: 'inProgress', label: 'In progress', icon: Loader, tone: 'bg-amber-50 text-amber-600' },
  { key: 'resolved', label: 'Resolved', icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600' },
];

export default function Dashboard({ stats, loading }) {
  return (
    <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {CARDS.map(({ key, label, icon: Icon, tone }) => (
        <div key={key} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">{label}</p>
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}><Icon size={16} /></span>
          </div>
          <p className="mt-2 text-3xl font-semibold tabular-nums">{loading && !stats ? '–' : stats?.[key] ?? 0}</p>
        </div>
      ))}
    </section>
  );
}
