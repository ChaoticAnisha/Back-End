import express from 'express';
import { UserRepository } from '../repositories/userRepository';
import { UserService } from '../services/userService';
import { UserController } from '../controllers/userController';

const router = express.Router();
const repo = new UserRepository();
const service = new UserService(repo);
const controller = new UserController(service);

router.get('/api/users', controller.getAll);
router.get('/api/users/:id', controller.getById);
router.post('/api/users', controller.create);

export default router;