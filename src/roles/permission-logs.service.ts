import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermissionLog } from './entities/permission-log.entity';

@Injectable()
export class PermissionLogsService {
  constructor(
    @InjectRepository(PermissionLog)
    private readonly permissionLogRepository: Repository<PermissionLog>,
  ) {}

  async findAll(): Promise<PermissionLog[]> {
    return this.permissionLogRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<PermissionLog> {
    const log = await this.permissionLogRepository.findOne({ where: { id } });
    if (!log) {
      throw new NotFoundException(`Permission log with ID ${id} not found`);
    }
    return log;
  }

  async create(
    userId: string,
    roleId: number,
    permissionId: number,
    action: string,
  ): Promise<PermissionLog> {
    const log = this.permissionLogRepository.create({
      userId,
      roleId,
      permissionId,
      action,
    });
    return this.permissionLogRepository.save(log);
  }
}
