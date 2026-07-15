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

@Entity('website_domains')
export class WebsiteDomain {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  websiteId: string;

  @OneToOne(() => Website, (website) => website.websiteDomain, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'websiteId' })
  website: Website;

  @Column({ type: 'varchar', length: 255 })
  domainName: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  registrar: string;

  @Column({ type: 'timestamp', nullable: true })
  expiryDate: Date;

  @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
  status: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
