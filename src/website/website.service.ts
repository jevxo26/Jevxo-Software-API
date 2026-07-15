import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateWebsiteDto } from './dto/create-website.dto';
import { UpdateWebsiteDto } from './dto/update-website.dto';
import { Website } from './entities/website.entity';

@Injectable()
export class WebsiteService {
  constructor(
    @InjectRepository(Website)
    private readonly websiteRepository: Repository<Website>,
  ) {}

  async create(createWebsiteDto: CreateWebsiteDto): Promise<Website> {
    const website = this.websiteRepository.create(createWebsiteDto);
    return await this.websiteRepository.save(website);
  }

  async findAll(): Promise<Website[]> {
    return await this.websiteRepository.find({
      relations: {
        hosting: true,
        websiteDomain: true,
        ssl: true,
        performance: true,
        analytics: true,
        backups: true,
        activities: true,
      },
    });
  }

  async findOne(id: string): Promise<Website> {
    const website = await this.websiteRepository.findOne({
      where: { id },
      relations: {
        hosting: true,
        websiteDomain: true,
        ssl: true,
        performance: true,
        analytics: true,
        backups: true,
        activities: true,
      },
    });
    if (!website) {
      throw new NotFoundException(`Website with ID ${id} not found`);
    }
    return website;
  }

  async update(
    id: string,
    updateWebsiteDto: UpdateWebsiteDto,
  ): Promise<Website> {
    const website = await this.websiteRepository.preload({
      id: id,
      ...updateWebsiteDto,
    });
    if (!website) {
      throw new NotFoundException(`Website with ID ${id} not found`);
    }
    return await this.websiteRepository.save(website);
  }

  async remove(id: string): Promise<void> {
    const website = await this.findOne(id);
    await this.websiteRepository.remove(website);
  }
}
