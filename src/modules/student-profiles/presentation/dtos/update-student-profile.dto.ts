import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentProfileDto } from './create-student-profile.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateStudentProfileDto extends PartialType(CreateStudentProfileDto) {
  @ApiPropertyOptional({ description: 'Actualizar el semestre del estudiante', example: 4 })
  semester?: number;
}
