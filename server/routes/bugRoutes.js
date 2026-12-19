import { Router } from 'express';
import mongoose from 'mongoose';
import { getBugs, getBug, createBug, updateBug, deleteBug } from '../controllers/bugController.js';

const router = Router();

// Express 4 does not catch rejected promises; forward them to the centralized error handler.
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ success: false, message: `Invalid bug ID: ${id}` });
  next();
});

router.route('/').get(wrap(getBugs)).post(wrap(createBug));
router.route('/:id').get(wrap(getBug)).put(wrap(updateBug)).delete(wrap(deleteBug));

export default router;
