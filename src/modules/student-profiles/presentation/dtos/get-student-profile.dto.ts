import { ApiProperty } from '@nestjs/swagger';

export class GetStudentProfileDto {
  constructor(partial?: Partial<GetStudentProfileDto>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
  @ApiProperty()
  id: string;

  @ApiProperty()
  userId: string;

  @ApiProperty()
  cu: string;

  @ApiProperty({ required: false })
  highSchool?: string;

  @ApiProperty({ required: false })
  highSchoolDiplomaUrl?: string;

  @ApiProperty({ required: false })
  degreeDate?: Date;

  @ApiProperty({ required: false })
  entryDate?: Date;

  @ApiProperty({ required: false })
  semester?: number;

  @ApiProperty({ required: false, type: [String] })
  programIds?: string[];

  @ApiProperty()
  created_at: Date;

  @ApiProperty()
  updated_at: Date;
}
