import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserModule } from './modules/user/user.module';
import { UploadModule } from './modules/upload/upload.module'; // opcional si quieres manejar uploads aquí
import { StudentProfilesModule } from './modules/student-profiles/student-profiles.module'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'myuser',
      password: 'mypassword',
      database: 'mydatabase',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ Solo en desarrollo
    }),
    UserModule,
    UploadModule, // solo si lo usarás directamente
    StudentProfilesModule,
  ],
})
export class AppModule {}
