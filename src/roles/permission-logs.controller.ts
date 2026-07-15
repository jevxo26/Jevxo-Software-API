import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PermissionLogsService } from './permission-logs.service';

@Controller('permission-logs')
export class PermissionLogsController {
  constructor(private readonly permissionLogsService: PermissionLogsService) {}

  @Get()
  findAll() {
    return this.permissionLogsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.permissionLogsService.findOne(id);
  }
}
