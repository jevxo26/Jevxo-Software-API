import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Website } from './website.entity';

@Entity('website_backups')
export class WebsiteBackup {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  websiteId: string;

  @ManyToOne(() => Website, (website) => website.backups, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'websiteId' })
  website: Website;

  @Column({ type: 'varchar', length: 100 })
  backupType: string;

  @Column({ type: 'timestamp' })
  backupDate: Date;

  @Column({ type: 'varchar', length: 50, default: 'COMPLETED' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
