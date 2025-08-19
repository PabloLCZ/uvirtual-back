import { Module } from '@nestjs/common';
import { UserController } from './presentation/controllers/user.controller';
import { UserService } from './application/user.service';
import { UploadModule } from '../upload/upload.module';
import { UserRepositoryImpl } from './infrastructure/repositories/user.repository.impl';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './domain/user.entity';

@Module({
  imports: [
    UploadModule,
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: 'IUserRepository',
      useClass: UserRepositoryImpl,
    },
  ],
  exports: [UserService, 'IUserRepository'], // <-- token y clase, no string con nombre
})
export class UserModule {}
