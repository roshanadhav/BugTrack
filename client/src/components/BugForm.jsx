import { useState } from 'react';
import { X } from 'lucide-react';

export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];

const field = 'mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';

export default function BugForm({ bug, onSubmit, onClose }) {
  const isEdit = Boolean(bug);
  const [form, setForm] = useState({
    title: bug?.title || '',
    description: bug?.description || '',
    severity: bug?.severity || 'Medium',
    status: bug?.status || 'Open',
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) return setError('Title must be at least 3 characters.');
    if (!form.description.trim()) return setError('Description is required.');
    setSaving(true);
    setError('');
    try {
      await onSubmit({ ...form, title: form.title.trim(), description: form.description.trim() });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-gray-900/40 p-0 sm:items-center sm:p-4" onClick={onClose}>
      <form onSubmit={submit} onClick={(e) => e.stopPropagation()} className="max-h-full w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">{isEdit ? 'Edit bug' : 'Report a bug'}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-1 text-gray-500 hover:bg-gray-100"><X size={18} /></button>
        </div>
        {error && <p role="alert" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
        <label className="mt-4 block text-sm font-medium">Title
          <input name="title" value={form.title} onChange={change} placeholder="Login button does nothing on Safari" className={field} autoFocus />
        </label>
        <label className="mt-4 block text-sm font-medium">Description
          <textarea name="description" value={form.description} onChange={change} rows={4} placeholder="Steps to reproduce, expected and actual behavior" className={field} />
        </label>
        <div className={`mt-4 grid gap-4 ${isEdit ? 'sm:grid-cols-2' : ''}`}>
          <label className="block text-sm font-medium">Severity
            <select name="severity" value={form.severity} onChange={change} className={field}>{SEVERITIES.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
          {isEdit && (
            <label className="block text-sm font-medium">Status
              <select name="status" value={form.status} onChange={change} className={field}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
            </label>
          )}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50">Cancel</button>
          <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Report bug'}
          </button>
        </div>
      </form>
    </div>
  );
}
