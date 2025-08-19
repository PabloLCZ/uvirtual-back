import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { userPhotoMulterOptions, diplomaMulterOptions } from './multer.local.config';
import { UploadService } from './upload.service';

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('user-photo')
  @UseInterceptors(FileInterceptor('file', userPhotoMulterOptions))
  uploadUserPhoto(@UploadedFile() file: Express.Multer.File) {
    return this.uploadService.handleFile(file);
  }

  @Post('diploma')
  @UseInterceptors(FileInterceptor('file', diplomaMulterOptions))
  uploadDiploma(@UploadedFile() file: Express.Multer.File) {
    return this.uploadService.handleFile(file);
  }
}
