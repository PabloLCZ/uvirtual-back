import { StudentProfile } from './studentProfile.entity';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

export interface IStudentProfileRepository {
  create(profile: StudentProfile): Promise<StudentProfile>;
  findAll(page?: number, limit?: number): Promise<PaginationResult<StudentProfile>>;
  findById(id: string): Promise<StudentProfile | null>;
  update(id: string, profile: Partial<StudentProfile>): Promise<StudentProfile>;
  softDelete(id: string): Promise<void>;
}
