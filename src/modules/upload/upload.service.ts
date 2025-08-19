import { Injectable } from '@nestjs/common';
import { Express } from 'express';


@Injectable()
export class UploadService {
  handleFile(file: Express.Multer.File) {
    // Aquí podrías guardar info en BD o procesar
    return {
      filename: file.filename,
      path: file.path,
      mimetype: file.mimetype,
      size: file.size,
    };
  }
}
