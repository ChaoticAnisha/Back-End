import { UserRepository } from '../repositories/userRepository';
import { CreateUserDto } from '../dtos/createUserDto';
import { User } from '../types/users';

export class UserService {
  constructor(private repo: UserRepository) {}

  getAllUsers(): User[] {
    return this.repo.getAll();
  }

  getUserById(id: string): User | null {
    return this.repo.getById(id) || null;
  }

  createUser(dto: CreateUserDto): string | null {
    if (this.repo.exists(dto.id)) return 'User already exists';
    this.repo.create(dto);
    return null;
  }
}