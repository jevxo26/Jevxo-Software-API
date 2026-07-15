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

@Entity('website_analytics')
export class WebsiteAnalytics {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  websiteId: string;

  @ManyToOne(() => Website, (website) => website.analytics, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'websiteId' })
  website: Website;

  @Column({ type: 'int', default: 0 })
  visitors: number;

  @Column({ type: 'int', default: 0 })
  pageViews: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, nullable: true })
  bounceRate: number;

  @Column({ type: 'timestamp', nullable: true })
  lastUpdated: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
