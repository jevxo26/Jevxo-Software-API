import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { AssignPermissionsDto } from './dto/assign-permissions.dto';
import { AssignRoleDto } from './dto/assign-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  async createRole(@Body() createRoleDto: CreateRoleDto) {
    return await this.rolesService.createRole(createRoleDto);
  }

  @Get()
  async findAllRoles() {
    return await this.rolesService.findAllRoles();
  }

  @Get(':id')
  async findOneRole(@Param('id', ParseIntPipe) id: number) {
    return await this.rolesService.findOneRole(id);
  }

  @Post(':id/permissions')
  async assignPermissions(
    @Param('id', ParseIntPipe) id: number,
    @Body() assignPermissionsDto: AssignPermissionsDto,
  ) {
    // We are passing a dummy system user id 'system' for now
    // In a real scenario, this would come from the JWT Payload (req.user.id)
    return await this.rolesService.assignPermissionsToRole(
      id,
      assignPermissionsDto.permissionIds,
      'system',
    );
  }

  @Post('users/:userId/assign')
  async assignRoleToUser(
    @Param('userId', ParseUUIDPipe) userId: string,
    @Body() assignRoleDto: AssignRoleDto,
  ) {
    return await this.rolesService.assignRoleToUser(
      userId,
      assignRoleDto.roleId,
    );
  }
}
