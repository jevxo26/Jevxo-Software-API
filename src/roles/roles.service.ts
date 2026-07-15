import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Role } from './entities/role.entity';
import { Permission } from './entities/permission.entity';
import { SystemModule } from './entities/system-module.entity';
import { UserRole } from './entities/user-role.entity';
import { RolePermission } from './entities/role-permission.entity';
import { PermissionLog } from './entities/permission-log.entity';
import { CreateRoleDto } from './dto/create-role.dto';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
    @InjectRepository(Permission)
    private readonly permissionRepo: Repository<Permission>,
    @InjectRepository(SystemModule)
    private readonly moduleRepo: Repository<SystemModule>,
    @InjectRepository(UserRole)
    private readonly userRoleRepo: Repository<UserRole>,
    @InjectRepository(RolePermission)
    private readonly rolePermissionRepo: Repository<RolePermission>,
    @InjectRepository(PermissionLog)
    private readonly permissionLogRepo: Repository<PermissionLog>,
  ) {}

  // --- Roles ---
  async createRole(createRoleDto: CreateRoleDto): Promise<Role> {
    const role = this.roleRepo.create(createRoleDto);
    return await this.roleRepo.save(role);
  }

  async findAllRoles(): Promise<Role[]> {
    return await this.roleRepo.find({
      relations: { rolePermissions: { permission: { module: true } } },
    });
  }

  async findOneRole(id: number): Promise<Role> {
    const role = await this.roleRepo.findOne({
      where: { id },
      relations: { rolePermissions: { permission: { module: true } } },
    });
    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return role;
  }

  // --- Assign Permissions ---
  async assignPermissionsToRole(
    roleId: number,
    permissionIds: number[],
    userId: string = 'system',
  ): Promise<RolePermission[]> {
    const role = await this.findOneRole(roleId);

    // Clear existing permissions for simplicity (or we can diff them)
    await this.rolePermissionRepo.delete({ roleId: role.id });

    const rolePermissions: RolePermission[] = [];
    for (const permId of permissionIds) {
      const permission = await this.permissionRepo.findOne({
        where: { id: permId },
      });
      if (permission) {
        const rp = this.rolePermissionRepo.create({
          roleId: role.id,
          permissionId: permission.id,
        });
        rolePermissions.push(rp);

        // Log action
        await this.permissionLogRepo.save(
          this.permissionLogRepo.create({
            userId,
            roleId: role.id,
            permissionId: permission.id,
            action: 'ASSIGN_PERMISSION',
          }),
        );
      }
    }
    await this.rolePermissionRepo.save(rolePermissions);
    return rolePermissions;
  }

  // --- Assign Role to User ---
  async assignRoleToUser(userId: string, roleId: number): Promise<UserRole> {
    const role = await this.findOneRole(roleId);
    // In a real app, verify user exists as well

    // Optional: remove existing roles if user can only have one role,
    // or just add to collection if multiple roles supported.
    // Assuming multiple roles supported:
    const existing = await this.userRoleRepo.findOne({
      where: { userId, roleId: role.id },
    });
    if (existing) {
      return existing;
    }

    const userRole = this.userRoleRepo.create({
      userId,
      roleId: role.id,
    });
    return await this.userRoleRepo.save(userRole);
  }

  // --- System Modules and Permissions ---
  async findAllModules(): Promise<SystemModule[]> {
    return await this.moduleRepo.find({
      relations: { permissions: true },
    });
  }
}
