import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('permission_log')
export class PermissionLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'uuid' })
  userId: string;

  @Column()
  roleId: number;

  @Column()
  permissionId: number;

  @Column({ type: 'varchar', length: 255 })
  action: string;

  @CreateDateColumn()
  createdAt: Date;
}
