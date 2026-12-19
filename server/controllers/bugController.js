import Bug, { STATUSES } from '../models/Bug.js';

const pickFields = ({ title, description, severity, status } = {}) =>
  Object.fromEntries(Object.entries({ title, description, severity, status }).filter(([, v]) => v !== undefined));

const notFound = (res) => res.status(404).json({ success: false, message: 'Bug not found' });
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Stats are always computed over the whole collection, independent of filters.
const getStats = async () => {
  const grouped = await Bug.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const byStatus = Object.fromEntries(grouped.map((g) => [g._id, g.count]));
  const stats = { total: grouped.reduce((sum, g) => sum + g.count, 0) };
  STATUSES.forEach((s) => (stats[s] = byStatus[s] || 0));
  return { total: stats.total, open: stats.Open, inProgress: stats['In Progress'], resolved: stats.Resolved };
};

export const getBugs = async (req, res) => {
  const { search, severity, status } = req.query;
  const query = {};
  if (severity) query.severity = severity;
  if (status) query.status = status;
  if (search && search.trim()) {
    const rx = new RegExp(escapeRegex(search.trim()), 'i');
    query.$or = [{ title: rx }, { description: rx }];
  }
  const [bugs, stats] = await Promise.all([Bug.find(query).sort({ createdAt: -1 }), getStats()]);
  res.json({ success: true, count: bugs.length, stats, data: bugs });
};

export const getBug = async (req, res) => {
  const bug = await Bug.findById(req.params.id);
  if (!bug) return notFound(res);
  res.json({ success: true, data: bug });
};

export const createBug = async (req, res) => {
  const bug = await Bug.create(pickFields(req.body));
  res.status(201).json({ success: true, message: 'Bug created', data: bug });
};

export const updateBug = async (req, res) => {
  const bug = await Bug.findByIdAndUpdate(req.params.id, pickFields(req.body), { new: true, runValidators: true });
  if (!bug) return notFound(res);
  res.json({ success: true, message: 'Bug updated', data: bug });
};

export const deleteBug = async (req, res) => {
  const bug = await Bug.findByIdAndDelete(req.params.id);
  if (!bug) return notFound(res);
  res.json({ success: true, message: 'Bug deleted', data: { _id: bug._id } });
};
