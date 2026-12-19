import { useCallback, useEffect, useState } from 'react';
import { Search, X, CheckCircle2, AlertCircle } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import BugForm, { SEVERITIES, STATUSES } from './components/BugForm.jsx';
import BugList from './components/BugList.jsx';
import * as bugService from './services/bugService.js';

const EMPTY_FILTERS = { search: '', severity: '', status: '' };
const select = 'rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200';

export default function App() {
  const [bugs, setBugs] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState(null);
  const [formBug, setFormBug] = useState(undefined); // undefined = closed, null = create, object = edit

  const notify = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(filters.search), 300);
    return () => clearTimeout(t);
  }, [filters.search]);

  const loadBugs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await bugService.fetchBugs({ search: debouncedSearch, severity: filters.severity, status: filters.status });
      setBugs(res.data);
      setStats(res.stats);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filters.severity, filters.status]);

  useEffect(() => { loadBugs(); }, [loadBugs]);

  const saveBug = async (payload) => {
    const editing = formBug && formBug._id;
    if (editing) await bugService.updateBug(formBug._id, payload);
    else await bugService.createBug(payload);
    setFormBug(undefined);
    notify(editing ? 'Bug updated' : 'Bug created');
    loadBugs();
  };

  const removeBug = async (bug) => {
    try {
      await bugService.deleteBug(bug._id);
      notify('Bug deleted');
      loadBugs();
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const hasFilters = Boolean(filters.search || filters.severity || filters.status);
  const setFilter = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));
  const clearFilters = () => { setFilters(EMPTY_FILTERS); setDebouncedSearch(''); };

  return (
    <div className="min-h-screen md:pl-60">
      <Navbar onNewBug={() => setFormBug(null)} />
      <main className="mx-auto max-w-6xl space-y-5 p-4 md:p-8">
        <header>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-500">Report, prioritize and track software bugs.</p>
        </header>

        <Dashboard stats={stats} loading={loading} />

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input name="search" value={filters.search} onChange={setFilter} placeholder="Search by title or description" aria-label="Search bugs" className={`${select} w-full pl-9`} />
          </div>
          <select name="severity" value={filters.severity} onChange={setFilter} aria-label="Filter by severity" className={select}>
            <option value="">All severities</option>{SEVERITIES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <select name="status" value={filters.status} onChange={setFilter} aria-label="Filter by status" className={select}>
            <option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center justify-center gap-1 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium hover:bg-gray-50">
              <X size={14} /> Clear filters
            </button>
          )}
        </div>

        {error ? (
          <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p className="font-medium">Could not load bugs</p>
            <p className="mt-0.5">{error}</p>
            <button onClick={loadBugs} className="mt-3 rounded-lg bg-red-600 px-3 py-1.5 font-medium text-white hover:bg-red-700">Try again</button>
          </div>
        ) : (
          <BugList bugs={bugs} loading={loading} hasFilters={hasFilters} onEdit={setFormBug} onDelete={removeBug} onNewBug={() => setFormBug(null)} onClearFilters={clearFilters} />
        )}
      </main>

      {formBug !== undefined && <BugForm key={formBug?._id || 'new'} bug={formBug} onSubmit={saveBug} onClose={() => setFormBug(undefined)} />}

      {toast && (
        <div role="status" className={`fixed bottom-4 right-4 z-[60] flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-white shadow-lg ${toast.type === 'error' ? 'bg-red-600' : 'bg-gray-900'}`}>
          {toast.type === 'error' ? <AlertCircle size={16} /> : <CheckCircle2 size={16} />}{toast.message}
        </div>
      )}
    </div>
  );
}
