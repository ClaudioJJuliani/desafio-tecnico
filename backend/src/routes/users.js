import { Router } from 'express';
import * as userController from '../controllers/userController.js';
import { isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

// Todas as rotas de usuários exigem privilégios de admin
router.use(isAdmin);

router.get('/', userController.listUsers);
router.post('/', userController.createUser);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;
