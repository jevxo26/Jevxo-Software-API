import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { SystemModule } from './system-module.entity';
import { RolePermission } from './role-permission.entity';

@Entity('permission')
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => SystemModule, (module) => module.permissions)
  @JoinColumn({ name: 'moduleId' })
  module: SystemModule;

  @Column()
  moduleId: number;

  @Column({ type: 'varchar', length: 255 })
  action: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(
    () => RolePermission,
    (rolePermission: RolePermission) => rolePermission.permission,
  )
  rolePermissions: RolePermission[];
}
