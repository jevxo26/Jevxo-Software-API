import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { SystemModule } from './entities/system-module.entity';
import { UserRole } from './entities/user-role.entity';
import { RolePermission } from './entities/role-permission.entity';
import { PermissionLog } from './entities/permission-log.entity';

import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { ModulesController } from './modules.controller';
import { PermissionsService } from './permissions.service';
import { PermissionsController } from './permissions.controller';
import { PermissionLogsService } from './permission-logs.service';
import { PermissionLogsController } from './permission-logs.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Role,
      Permission,
      SystemModule,
      UserRole,
      RolePermission,
      PermissionLog,
    ]),
  ],
  providers: [RolesService, PermissionsService, PermissionLogsService],
  controllers: [
    RolesController,
    ModulesController,
    PermissionsController,
    PermissionLogsController,
  ],
  exports: [
    TypeOrmModule,
    RolesService,
    PermissionsService,
    PermissionLogsService,
  ],
})
export class RolesModule {}
