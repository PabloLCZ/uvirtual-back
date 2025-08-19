import {
    Controller, Get, Post, Patch, Delete, Param, Body, Query, ParseUUIDPipe, HttpCode, HttpStatus, Inject, UploadedFile, UseInterceptors
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiConsumes } from '@nestjs/swagger';
import { UserService } from '../../application/user.service';
import { CreateUserDto } from '../dtos/create-user.dto';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { GetUserDto } from '../dtos/get-user.dto';
import { PaginationResult } from 'src/utils/types/pagination-result.interface';

//subida de archivos
import { FileInterceptor } from '@nestjs/platform-express';
import { userPhotoMulterOptions } from '../../../upload/multer.local.config';
import { UploadService } from '../../../upload/upload.service';

@ApiTags('Users')
@Controller('users')
export class UserController {
        constructor(
            private readonly userService: UserService,
            private readonly uploadService: UploadService
        ) {}

        @Get()
        @ApiOperation({ summary: 'Get all users with pagination' })
        @ApiQuery({ name: 'page', required: false, type: Number })
        @ApiQuery({ name: 'limit', required: false, type: Number })
        @ApiResponse({ status: 200, type: [GetUserDto] })
        async findAll(
            @Query('page') page = 1,
            @Query('limit') limit = 10
        ): Promise<PaginationResult<GetUserDto>> {
            const { data, meta, links } = await this.userService.findAll(Number(page), Number(limit));
            return {
                data: data.map(user => new GetUserDto({
                    ...user,
                    birth_date: user.birth_date ? new Date(user.birth_date) : undefined
                })),
                meta,
                links,
            };
        }

        @Get(':id')
        @ApiOperation({ summary: 'Get a user by ID' })
        @ApiResponse({ status: 200, type: GetUserDto })
        async findOne(@Param('id', ParseUUIDPipe) id: string): Promise<GetUserDto> {
            const user = await this.userService.findById(id);
            return new GetUserDto({
                ...user,
                birth_date: user.birth_date ? new Date(user.birth_date) : undefined
            });
        }

    @Post()
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Create a new user with optional photo' })
    @ApiResponse({ status: 201, type: GetUserDto })
    @UseInterceptors(FileInterceptor('photo', userPhotoMulterOptions))
    async create(
        @Body() createUserDto: CreateUserDto,
        @UploadedFile() photo?: Express.Multer.File
    ): Promise<GetUserDto> {
        let photo_url: string | undefined = undefined;
        if (photo) {
            const fileInfo = this.uploadService.handleFile(photo);
            photo_url = fileInfo.path;
        }
        const user = await this.userService.create({ ...createUserDto, photo_url });
        return new GetUserDto({
            ...user,
            birth_date: user.birth_date ? new Date(user.birth_date) : undefined
        });
    }

    @Patch(':id')
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Update a user by ID with optional photo' })
    @ApiResponse({ status: 200, type: GetUserDto })
    @UseInterceptors(FileInterceptor('photo', userPhotoMulterOptions))
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() updateUserDto: UpdateUserDto,
        @UploadedFile() photo?: Express.Multer.File
    ): Promise<GetUserDto> {
        let photo_url: string | undefined = undefined;
        if (photo) {
            const fileInfo = this.uploadService.handleFile(photo);
            photo_url = fileInfo.path;
        }
        const user = await this.userService.update(id, { ...updateUserDto, photo_url });
        return new GetUserDto({
            ...user,
            birth_date: user.birth_date ? new Date(user.birth_date) : undefined
        });
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a user by ID' })
    async remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
        await this.userService.delete(id);
    }
}
