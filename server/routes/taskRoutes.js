import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getTaskStats,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { taskValidation, taskUpdateValidation, validate } from '../middleware/validate.js';

const router = Router();

router.use(protect);

router.get('/stats', getTaskStats);
router.get('/', getTasks);
router.get('/:id', getTaskById);
router.post('/', taskValidation, validate, createTask);
router.put('/:id', taskUpdateValidation, validate, updateTask);
router.delete('/:id', deleteTask);

export default router;
