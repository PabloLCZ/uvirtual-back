import { User } from './user.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export interface IUserRepository {
  create(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;

  // con paginación
  findAll(page: number, limit: number): Promise<PaginationResult<User>>;

  update(user: User): Promise<User>;
  delete(id: string): Promise<void>;
}
