import { useState } from 'react';
import { SearchX, Inbox } from 'lucide-react';
import BugCard, { RowActions, SeverityBadge, StatusBadge, formatDate } from './BugCard.jsx';

export default function BugList({ bugs, loading, hasFilters, onEdit, onDelete, onNewBug, onClearFilters }) {
  const [pending, setPending] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = async () => {
    setDeleting(true);
    await onDelete(pending);
    setDeleting(false);
    setPending(null);
  };

  if (loading && bugs.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-xl border border-gray-200 bg-white py-16" role="status">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600" />
        <span className="ml-3 text-sm text-gray-500">Loading bugs…</span>
      </div>
    );
  }

  if (bugs.length === 0) {
    const Icon = hasFilters ? SearchX : Inbox;
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white px-4 py-14 text-center">
        <Icon className="mx-auto text-gray-400" size={32} />
        <h3 className="mt-3 font-medium">{hasFilters ? 'No bugs match these filters' : 'No bugs reported yet'}</h3>
        <p className="mt-1 text-sm text-gray-500">{hasFilters ? 'Try a different search or clear the filters.' : 'Report the first bug to start tracking.'}</p>
        <button onClick={hasFilters ? onClearFilters : onNewBug} className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700">
          {hasFilters ? 'Clear filters' : 'Report bug'}
        </button>
      </div>
    );
  }

  return (
    <>
      <ul className="space-y-3 md:hidden">
        {bugs.map((b) => <BugCard key={b._id} bug={b} onEdit={onEdit} onDelete={setPending} />)}
      </ul>

      <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-200 bg-gray-50 text-gray-600">
            <tr>{['Title', 'Description', 'Severity', 'Status', 'Created', ''].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bugs.map((b) => (
              <tr key={b._id} className="hover:bg-gray-50">
                <td className="max-w-[14rem] px-4 py-3 font-medium">{b.title}</td>
                <td className="max-w-xs px-4 py-3 text-gray-600"><p className="line-clamp-2">{b.description}</p></td>
                <td className="px-4 py-3"><SeverityBadge value={b.severity} /></td>
                <td className="px-4 py-3"><StatusBadge value={b.status} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-gray-500">{formatDate(b.createdAt)}</td>
                <td className="px-4 py-3"><RowActions bug={b} onEdit={onEdit} onDelete={setPending} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4" onClick={() => !deleting && setPending(null)}>
          <div role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <h2 className="text-lg font-semibold">Delete this bug?</h2>
            <p className="mt-1 text-sm text-gray-600">“{pending.title}” will be permanently removed. This cannot be undone.</p>
            <div className="mt-5 flex justify-end gap-2">
              <button onClick={() => setPending(null)} disabled={deleting} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button onClick={confirmDelete} disabled={deleting} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60">{deleting ? 'Deleting…' : 'Delete bug'}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
