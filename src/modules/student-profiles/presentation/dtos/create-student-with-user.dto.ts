import { CreateUserDto } from '../../../user/presentation/dtos/create-user.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString, IsInt, IsArray, Length } from 'class-validator';

export class CreateStudentWithUserDto extends CreateUserDto {
  @ApiProperty({ description: 'Código universitario', example: '2025-12345' })
  @IsString()
  @Length(1, 50)
  cu: string;

  @ApiProperty({ description: 'Nombre del colegio de bachillerato', required: false })
  @IsOptional()
  @IsString()
  highSchool?: string;

  @IsOptional()
  @IsString()
  highSchoolDiplomaUrl?: string;

  @ApiProperty({
    description: 'Diploma de bachillerato (archivo binario)',
    type: 'string',
    format: 'binary',
    required: false,
  })
  @IsOptional()
  highSchoolDiploma?: Express.Multer.File;

  @ApiProperty({ description: 'Fecha de titulación de bachillerato', required: false })
  @IsOptional()
  @IsDateString()
  degreeDate?: Date;

  @ApiProperty({ description: 'Fecha de ingreso a la universidad', required: false })
  @IsOptional()
  @IsDateString()
  entryDate?: Date;

  @ApiProperty({ description: 'Número de semestre actual', required: false })
  @IsOptional()
  @IsInt()
  semester?: number;

  @ApiProperty({ description: 'Lista de programas asociados (IDs)', required: false, type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  programIds?: string[];
}
