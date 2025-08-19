import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentProfile } from '../domain/studentProfile.entity';
import { IStudentProfileRepository } from '../domain/IStudentProfileRepository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

@Injectable()
export class StudentProfileRepositoryImpl implements IStudentProfileRepository {
  constructor(
    @InjectRepository(StudentProfile)
    private readonly repository: Repository<StudentProfile>,
  ) {}

  async create(profile: StudentProfile): Promise<StudentProfile> {
    return await this.repository.save(profile);
  }

  async findAll(page = 1, limit = 10): Promise<PaginationResult<StudentProfile>> {
    const [data, total] = await this.repository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      relations: ['user'],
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

  async findById(id: string): Promise<StudentProfile | null> {
    return await this.repository.findOne({
      where: { id },
      relations: ['user'],
    });
  }

  async update(id: string, profile: Partial<StudentProfile>): Promise<StudentProfile> {
    await this.repository.update(id, profile);
    const updated = await this.findById(id);
    if (!updated) {
      throw new Error(`StudentProfile con id ${id} no encontrado`);
    }
    return updated;
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
