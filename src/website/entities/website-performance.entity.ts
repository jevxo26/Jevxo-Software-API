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

@Entity('website_performance')
export class WebsitePerformance {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  websiteId: string;

  @OneToOne(() => Website, (website) => website.performance, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'websiteId' })
  website: Website;

  @Column({ type: 'int', nullable: true })
  speedScore: number;

  @Column({ type: 'int', nullable: true })
  seoScore: number;

  @Column({ type: 'int', nullable: true })
  securityScore: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  uptime: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
