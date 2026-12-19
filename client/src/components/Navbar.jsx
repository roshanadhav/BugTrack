import { Bug, LayoutDashboard, Plus } from 'lucide-react';

export default function Navbar({ onNewBug }) {
  return (
    <aside className="border-b border-gray-200 bg-white md:fixed md:inset-y-0 md:left-0 md:w-60 md:border-b-0 md:border-r">
      <div className="flex items-center justify-between px-4 py-3 md:flex-col md:items-stretch md:gap-6 md:px-5 md:py-6">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white"><Bug size={18} /></span>
          <span className="text-lg font-semibold">BugTrack</span>
        </div>
        <nav className="hidden md:block">
          <span className="flex items-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
            <LayoutDashboard size={16} /> Dashboard
          </span>
        </nav>
        <button onClick={onNewBug} className="flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
          <Plus size={16} /> Report bug
        </button>
      </div>
    </aside>
  );
}
