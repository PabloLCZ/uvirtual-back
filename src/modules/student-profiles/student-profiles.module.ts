import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentProfilesController } from './presentation/controllers/student-profiles.controller';
import { StudentProfilesService } from './application/student-profiles.service';
import { StudentProfileRepositoryImpl } from './infrastructure/studentProfile.repository.impl';
import { StudentProfile } from './domain/studentProfile.entity';
import { UploadModule } from '../upload/upload.module';
import { UserModule } from '../user/user.module'; // para poder usar UserService

@Module({
  imports: [
    TypeOrmModule.forFeature([StudentProfile]),
    UploadModule,
    UserModule, // Importamos para poder crear usuarios desde StudentProfileService
  ],
  controllers: [StudentProfilesController],
  providers: [
    StudentProfilesService,
    {
      provide: 'IStudentProfileRepository',
      useClass: StudentProfileRepositoryImpl,
    },
  ],
  exports: [StudentProfilesService, 'IStudentProfileRepository'],
})
export class StudentProfilesModule {}
