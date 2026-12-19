export const notFoundHandler = (req, res) =>
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ success: false, message: errors.join('. '), errors });
  }
  if (err.name === 'CastError') return res.status(400).json({ success: false, message: `Invalid ${err.path}: ${err.value}` });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ success: false, message: 'Malformed JSON body' });
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.status ? err.message : 'Internal server error' });
};
