import { Request, Response } from 'express';
import { UserService } from '../services/userService';

export class UserController {
  constructor(private service: UserService) {}

  getAll = (req: Request, res: Response) => {
    res.json(this.service.getAllUsers());
  };

  getById = (req: Request, res: Response) => {
    const user = this.service.getUserById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  };

  create = (req: Request, res: Response) => {
    const error = this.service.createUser(req.body);
    if (error) return res.status(400).json({ error });
    res.status(201).json({ message: 'User created' });
  };
}