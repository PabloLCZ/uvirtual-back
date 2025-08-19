// src/modules/user/presentation/dtos/paginated-user.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { GetUserDto } from './get-user.dto';

export class PaginatedUserDto {
  @ApiProperty({ type: [GetUserDto], description: 'Lista de usuarios' })
  items: GetUserDto[];

  @ApiProperty({ description: 'Número total de usuarios' })
  total: number;

  @ApiProperty({ description: 'Número de página actual' })
  page: number;

  @ApiProperty({ description: 'Cantidad de usuarios por página' })
  limit: number;
}
