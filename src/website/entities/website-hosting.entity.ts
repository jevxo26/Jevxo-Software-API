import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Website } from './website.entity';

@Entity('website_hosting')
export class WebsiteHosting {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  websiteId: string;

  @OneToOne(() => Website, (website) => website.hosting, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'websiteId' })
  website: Website;

  @Column({ type: 'varchar', length: 255, nullable: true })
  server: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  storage: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  bandwidth: string;

  @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
