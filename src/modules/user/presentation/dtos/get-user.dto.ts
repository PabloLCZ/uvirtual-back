import { ApiProperty } from '@nestjs/swagger';

export class GetUserDto {
  @ApiProperty({ description: 'ID del usuario' })
  id: string;

  @ApiProperty({ description: 'Primer nombre del usuario' })
  first_name: string;

  @ApiProperty({ description: 'Apellido del usuario' })
  last_name: string;

  @ApiProperty({ description: 'Correo electrónico del usuario' })
  email: string;

  @ApiProperty({ description: 'Carnet de identidad' })
  ci: string;

  @ApiProperty({ description: 'Fecha de nacimiento', required: false })
  birth_date?: Date;

  @ApiProperty({ description: 'Género', required: false })
  gender?: string;

  @ApiProperty({ description: 'Teléfono', required: false })
  phone?: string;

  @ApiProperty({ description: 'Ciudad', required: false })
  city?: string;

  @ApiProperty({ description: 'País', required: false })
  country?: string;

  @ApiProperty({ description: 'URL de la foto del usuario', required: false })
  photo_url?: string;

  @ApiProperty({ description: 'Indica si el usuario está activo' })
  is_active: boolean;

  @ApiProperty({ description: 'Fecha de creación' })
  created_at: Date;

  updated_at: Date;
    constructor(partial?: Partial<GetUserDto>) {
      if (partial) {
        Object.assign(this, partial);
      }
    }
}
