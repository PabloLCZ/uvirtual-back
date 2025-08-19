// src/modules/user/infrastructure/repositories/user.repository.impl.ts

import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { IUserRepository } from 'src/modules/user/domain/user.repository';
import { User } from 'src/modules/user/domain/user.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class UserRepositoryImpl implements IUserRepository {
    constructor(
        @InjectRepository(User)
        private readonly repository: Repository<User>,
    ) { }

    async create(user: User): Promise<User> {
        return await this.repository.save(user);
    }

    async findById(id: string): Promise<User | null> {
        return await this.repository.findOne({ where: { id } });
    }

    async findAll(page: number, limit: number): Promise<PaginationResult<User>> {
        const [data, total] = await this.repository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
        });
        return {
            data,
            meta: {
                totalItems: total,
                itemsPerPage: limit,
                currentPage: page,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async update(user: User): Promise<User> {
        await this.repository.update(user.id, user);
        return this.findById(user.id) as Promise<User>;
    }

    async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }
}
