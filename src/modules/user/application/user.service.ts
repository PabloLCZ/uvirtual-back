import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { IUserRepository } from '../domain/user.repository';
import { User } from '../domain/user.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { CreateUserDto } from '../presentation/dtos/create-user.dto';
import { UpdateUserDto } from '../presentation/dtos/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) { }

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = new User(createUserDto); // <-- pasa el DTO aquí
    return this.userRepository.create(user);
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

  async findAll(page = 1, limit = 10): Promise<PaginationResult<User>> {
    return this.userRepository.findAll(page, limit);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) throw new NotFoundException(`User with id ${id} not found`);

    // Crea un nuevo User combinando los datos existentes + DTO
    const updatedUser = new User({ ...existingUser, ...updateUserDto });
    return this.userRepository.update(updatedUser);
  }

  async delete(id: string): Promise<void> {
    const existingUser = await this.userRepository.findById(id);
    if (!existingUser) throw new NotFoundException(`User with id ${id} not found`);
    await this.userRepository.delete(id);
  }
}
