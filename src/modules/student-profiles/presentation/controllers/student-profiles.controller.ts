import {
    Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseUUIDPipe, HttpCode, HttpStatus, UseInterceptors, UploadedFile
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiConsumes } from '@nestjs/swagger';
import { StudentProfilesService } from '../../application/student-profiles.service';
import { CreateStudentProfileDto } from '../dtos/create-student-profile.dto';
import { UpdateStudentProfileDto } from '../dtos/update-student-profile.dto';
import { GetStudentProfileDto } from '../dtos/get-student-profile.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';
import { FileInterceptor, FileFieldsInterceptor } from '@nestjs/platform-express';
import { diplomaMulterOptions } from '../../../upload/multer.local.config';
import { UploadService } from '../../../upload/upload.service';
import { CreateStudentWithUserDto } from '../dtos/create-student-with-user.dto';

@ApiTags('StudentProfiles')
@Controller('student-profiles')
export class StudentProfilesController {
    constructor(
        private readonly studentProfilesService: StudentProfilesService,
        private readonly uploadService: UploadService
    ) { }

    @Get()
    @ApiOperation({ summary: 'Get all student profiles with pagination' })
    @ApiQuery({ name: 'page', required: false, type: Number })
    @ApiQuery({ name: 'limit', required: false, type: Number })
    @ApiResponse({ status: 200, type: [GetStudentProfileDto] })
    async findAll(
        @Query('page') page = 1,
        @Query('limit') limit = 10
    ): Promise<PaginationResult<GetStudentProfileDto>> {
        const { data, meta, links } = await this.studentProfilesService.findAll(Number(page), Number(limit));
        return {
            data: data.map(profile => new GetStudentProfileDto({
                ...profile
            })),
            meta,
            links,
        };
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a student profile by ID' })
    @ApiResponse({ status: 200, type: GetStudentProfileDto })
    async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<GetStudentProfileDto> {
        const profile = await this.studentProfilesService.findById(id);
        return new GetStudentProfileDto({
            ...profile
        });
    }

    @Post()
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Create a new student profile with optional high school diploma' })
    @ApiResponse({ status: 201, type: GetStudentProfileDto })
    @UseInterceptors(FileInterceptor('highSchoolDiploma', diplomaMulterOptions))
    async create(
        @Body() createStudentProfileDto: CreateStudentProfileDto,
        @UploadedFile() highSchoolDiploma?: Express.Multer.File
    ): Promise<GetStudentProfileDto> {
        let highSchoolDiplomaUrl: string | undefined = undefined;
        if (highSchoolDiploma) {
            const fileInfo = this.uploadService.handleFile(highSchoolDiploma);
            highSchoolDiplomaUrl = fileInfo.path;
        }
        // Convertir programIds a array si viene como string
        if (typeof createStudentProfileDto.programIds === 'string') {
            createStudentProfileDto.programIds = createStudentProfileDto.programIds ? [createStudentProfileDto.programIds] : [];
        }
        const profile = await this.studentProfilesService.create({ ...createStudentProfileDto, highSchoolDiplomaUrl });
        return new GetStudentProfileDto({
            ...profile
        });
    }

    @Patch(':id')
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Update a student profile by ID with optional high school diploma' })
    @ApiResponse({ status: 200, type: GetStudentProfileDto })
    @UseInterceptors(FileInterceptor('highSchoolDiploma', diplomaMulterOptions))
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateStudentProfileDto: UpdateStudentProfileDto,
        @UploadedFile() highSchoolDiploma?: Express.Multer.File
    ): Promise<GetStudentProfileDto> {
        let highSchoolDiplomaUrl: string | undefined = undefined;
        if (highSchoolDiploma) {
            const fileInfo = this.uploadService.handleFile(highSchoolDiploma);
            highSchoolDiplomaUrl = fileInfo.path;
        }
        // Convertir programIds a array si viene como string
        if (typeof updateStudentProfileDto.programIds === 'string') {
            updateStudentProfileDto.programIds = updateStudentProfileDto.programIds ? [updateStudentProfileDto.programIds] : [];
        }
        const profile = await this.studentProfilesService.update(id, { ...updateStudentProfileDto, highSchoolDiplomaUrl });
        return new GetStudentProfileDto({
            ...profile
        });
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a student profile by ID' })
    async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        await this.studentProfilesService.softDelete(id);
    }

    @Post('full')
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Create user + student profile' })
    @UseInterceptors(FileFieldsInterceptor([
        { name: 'photo', maxCount: 1 },
        { name: 'highSchoolDiploma', maxCount: 1 }
    ], {
        storage: undefined, // Se usa la config de cada campo en el servicio
    }))
    async createStudentWithUser(
        @Body() dto: CreateStudentWithUserDto,
        @UploadedFile() files?: { photo?: Express.Multer.File[], highSchoolDiploma?: Express.Multer.File[] }
    ) {
        // Asigna la ruta del archivo subido a los campos correctos
        if (files?.photo?.[0]) {
            const photoInfo = this.uploadService.handleFile(files.photo[0]);
            dto.photo_url = photoInfo.path;
        }
        if (files?.highSchoolDiploma?.[0]) {
            const diplomaInfo = this.uploadService.handleFile(files.highSchoolDiploma[0]);
            dto.highSchoolDiplomaUrl = diplomaInfo.path;
        }

        // Convertir programIds a array si viene como string
        if (dto && dto.programIds && typeof dto.programIds === 'string') {
            dto.programIds = [dto.programIds];
        }

        const profile = await this.studentProfilesService.createStudentWithUser(dto);
        return profile;
    }
}
