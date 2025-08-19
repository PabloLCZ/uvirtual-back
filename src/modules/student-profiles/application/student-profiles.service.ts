import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { StudentProfile } from '../domain/studentProfile.entity';
import type { IStudentProfileRepository } from '../domain/IStudentProfileRepository';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { CreateStudentProfileDto } from '../presentation/dtos/create-student-profile.dto';
import { UpdateStudentProfileDto } from '../presentation/dtos/update-student-profile.dto';
import {UserService} from '../../user/application/user.service';
import { CreateStudentWithUserDto } from '../presentation/dtos/create-student-with-user.dto';


@Injectable()
export class StudentProfilesService {
  constructor(
    @Inject('IStudentProfileRepository')
    private readonly repository: IStudentProfileRepository,
    private readonly userService: UserService
  ) {}

  async create(createDto: CreateStudentProfileDto): Promise<StudentProfile> {
    const profile = new StudentProfile({
      user: { id: createDto.userId } as any, // TypeORM solo necesita el id para la relación
      cu: createDto.cu,
      high_school: createDto.highSchool,
      high_school_diploma_url: createDto.highSchoolDiplomaUrl,
      degree_date: createDto.degreeDate,
      entry_date: createDto.entryDate,
      semester: createDto.semester,
      program_ids: createDto.programIds,
    });
    return this.repository.create(profile);
  }

  async findById(id: string): Promise<StudentProfile> {
    const profile = await this.repository.findById(id);
    if (!profile) throw new NotFoundException(`StudentProfile with id ${id} not found`);
    return profile;
  }

  async findAll(page = 1, limit = 10): Promise<PaginationResult<StudentProfile>> {
    return this.repository.findAll(page, limit);
  }

  async update(id: string, updateDto: UpdateStudentProfileDto): Promise<StudentProfile> {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`StudentProfile with id ${id} not found`);

    const updatedProfile = new StudentProfile({ ...existing, ...updateDto });
    return this.repository.update(id, updatedProfile);
  }

  async softDelete(id: string): Promise<void> {
    const existing = await this.repository.findById(id);
    if (!existing) throw new NotFoundException(`StudentProfile with id ${id} not found`);

    await this.repository.softDelete(id);
  }

  async createStudentWithUser(dto: CreateStudentWithUserDto): Promise<StudentProfile> {
    // 1️⃣ Crear el usuario (con photo_url)
    const user = await this.userService.create(dto);

    // 2️⃣ Crear el student profile usando el userId y la URL del diploma
    const createProfileDto: CreateStudentProfileDto = {
      userId: user.id,
      cu: dto.cu,
      highSchool: dto.highSchool,
      highSchoolDiplomaUrl: dto.highSchoolDiplomaUrl, // Este campo se asigna desde el controller
      degreeDate: dto.degreeDate,
      entryDate: dto.entryDate,
      semester: dto.semester,
      programIds: dto.programIds,
    };

    return this.create(createProfileDto);
  }
}
