import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { WebsiteService } from './website.service';
import { CreateWebsiteDto } from './dto/create-website.dto';
import { UpdateWebsiteDto } from './dto/update-website.dto';

@Controller('websites')
export class WebsiteController {
  constructor(private readonly websiteService: WebsiteService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createWebsiteDto: CreateWebsiteDto) {
    const data = await this.websiteService.create(createWebsiteDto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Website created successfully',
      data,
    };
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll() {
    const data = await this.websiteService.findAll();
    return {
      statusCode: HttpStatus.OK,
      message: 'Websites retrieved successfully',
      data,
    };
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    const data = await this.websiteService.findOne(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Website retrieved successfully',
      data,
    };
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateWebsiteDto: UpdateWebsiteDto,
  ) {
    const data = await this.websiteService.update(id, updateWebsiteDto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Website updated successfully',
      data,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    await this.websiteService.remove(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Website deleted successfully',
    };
  }
}
