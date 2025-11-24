import { User } from '../types/users';

export class UserRepository {
  private users: User[] = [];

  getAll(): User[] {
    return this.users;
  }

  getById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  create(user: User): void {
    this.users.push(user);
  }

  exists(id: string): boolean {
    return this.users.some(u => u.id === id);
  }
}