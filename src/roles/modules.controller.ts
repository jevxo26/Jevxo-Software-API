import { Controller, Get } from '@nestjs/common';
import { RolesService } from './roles.service';

@Controller('modules')
export class ModulesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  async findAllModules() {
    return await this.rolesService.findAllModules();
  }
}
