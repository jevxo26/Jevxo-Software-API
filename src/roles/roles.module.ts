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
  providers: [RolesService],
  controllers: [RolesController, ModulesController],
  exports: [TypeOrmModule, RolesService],
})
export class RolesModule {}
