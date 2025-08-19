import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsEmail,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsPhoneNumber,
  Matches,
  IsEnum,
  IsDate
} from 'class-validator';
import { Transform } from 'class-transformer';
enum Gender {
  MALE = 'male',
  FEMALE = 'female',
  OTHER = 'other',
}
export class CreateUserDto {
  @IsOptional()
  @IsString()
  photo_url?: string;
  @ApiProperty({
    description: 'Nombre del usuario',
    maxLength: 100,
    example: 'Juan',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  @Transform(({ value }) => value.trim())
  first_name: string;



  @ApiProperty({
    description: 'Apellido del usuario',
    maxLength: 100,
    example: 'Pérez',
  })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  @MaxLength(100, { message: 'El apellido no puede exceder 100 caracteres' })
  @Transform(({ value }) => value.trim())
  last_name: string;

  @ApiProperty({
    description: 'Correo electrónico único del usuario',
    maxLength: 255,
    example: 'juan.perez@example.com',
  })
  @IsEmail({}, { message: 'El correo electrónico no es válido' })
  @IsNotEmpty({ message: 'El correo electrónico es obligatorio' })
  @MaxLength(255, { message: 'El correo no puede exceder 255 caracteres' })
  @Transform(({ value }) => value.toLowerCase().trim())
  email: string;

  @ApiProperty({ description: 'Contraseña del usuario', minLength: 6 })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Carnet de identidad único del usuario', maxLength: 20 })
  @IsString()
  ci: string;

  @ApiProperty({ description: 'Fecha de nacimiento del usuario', required: false, type: 'string', format: 'date' })
  @IsOptional()
  @IsDate()
  birth_date?: Date;

  @ApiProperty({
    description: 'Género del usuario',
    enum: Gender,
    required: false,
    example: Gender.MALE,
  })
  @IsOptional()
  @IsEnum(Gender, { message: 'El género debe ser "male", "female" o "other"' })
  gender?: Gender;

  @ApiProperty({
    description: 'Teléfono del usuario',
    required: false,
    example: '+59112345678',
  })
  @IsOptional()
  @IsPhoneNumber(undefined, { message: 'El número de teléfono no es válido' })
  phone?: string;

  @ApiProperty({
    description: 'Ciudad del usuario',
    maxLength: 100,
    required: false,
    example: 'La Paz',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'La ciudad no puede exceder 100 caracteres' })
  @Transform(({ value }) => (value ? value.trim() : value))
  city?: string;

  @ApiProperty({
    description: 'País del usuario',
    maxLength: 100,
    required: false,
    example: 'Bolivia',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100, { message: 'El país no puede exceder 100 caracteres' })
  @Transform(({ value }) => (value ? value.trim() : value))
  country?: string;

  @ApiProperty({
    description: 'Foto del usuario (archivo binario)',
    type: 'string',
    format: 'binary',
    required: false,
  })
  @IsOptional()
  photo?: Express.Multer.File;

  @ApiProperty({
    description: 'Indica si el usuario mantiene la contraseña por defecto',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  default_password?: boolean;

  @ApiProperty({
    description: 'Indica si el usuario está activo',
    default: true,
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}
