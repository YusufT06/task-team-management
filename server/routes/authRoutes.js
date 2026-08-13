import { Router } from 'express';
import { register, login, getUsers, getMe } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { registerValidation, loginValidation, validate } from '../middleware/validate.js';

const router = Router();

router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.get('/users', protect, getUsers);
router.get('/me', protect, getMe);

export default router;
