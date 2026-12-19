import { Pencil, Trash2 } from 'lucide-react';

const SEVERITY_STYLES = {
  Low: 'bg-gray-100 text-gray-700',
  Medium: 'bg-blue-50 text-blue-700',
  High: 'bg-orange-50 text-orange-700',
  Critical: 'bg-red-100 text-red-700 font-semibold',
};
const STATUS_STYLES = {
  Open: { pill: 'bg-rose-50 text-rose-700', dot: 'bg-rose-500' },
  'In Progress': { pill: 'bg-amber-50 text-amber-700', dot: 'bg-amber-500' },
  Resolved: { pill: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
};

export const formatDate = (d) => new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export const SeverityBadge = ({ value }) => (
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${SEVERITY_STYLES[value]}`}>{value}</span>
);

export const StatusBadge = ({ value }) => (
  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[value].pill}`}>
    <span className={`h-1.5 w-1.5 rounded-full ${STATUS_STYLES[value].dot}`} />{value}
  </span>
);

export const RowActions = ({ bug, onEdit, onDelete }) => (
  <div className="flex gap-1">
    <button onClick={() => onEdit(bug)} aria-label={`Edit ${bug.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-indigo-600"><Pencil size={16} /></button>
    <button onClick={() => onDelete(bug)} aria-label={`Delete ${bug.title}`} className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
  </div>
);

// Mobile layout: one bug as a card.
export default function BugCard({ bug, onEdit, onDelete }) {
  return (
    <li className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium">{bug.title}</h3>
        <RowActions bug={bug} onEdit={onEdit} onDelete={onDelete} />
      </div>
      <p className="mt-1 line-clamp-3 text-sm text-gray-600">{bug.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <SeverityBadge value={bug.severity} />
        <StatusBadge value={bug.status} />
        <span className="text-xs text-gray-500">{formatDate(bug.createdAt)}</span>
      </div>
    </li>
  );
}
