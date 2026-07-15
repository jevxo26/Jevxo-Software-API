import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { WebsiteHosting } from './website-hosting.entity';
import { WebsiteDomain } from './website-domain.entity';
import { WebsiteSSL } from './website-ssl.entity';
import { WebsitePerformance } from './website-performance.entity';
import { WebsiteAnalytics } from './website-analytics.entity';
import { WebsiteBackup } from './website-backup.entity';
import { WebsiteActivity } from './website-activity.entity';


@Entity('websites')
export class Website {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'uuid' })
    clientId: string;

    @Column({ type: 'varchar', length: 255 })
    name: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    domain: string;

    @Column({ type: 'varchar', length: 255, nullable: true })
    subdomain: string;

    @Column({ type: 'varchar', length: 100, nullable: true })
    type: string;

    @Column({ type: 'varchar', length: 50, default: 'ACTIVE' })
    status: string;

    @OneToOne(() => WebsiteHosting, hosting => hosting.website, { cascade: true })
    hosting: WebsiteHosting;

    @OneToOne(() => WebsiteDomain, domain => domain.website, { cascade: true })
    websiteDomain: WebsiteDomain;

    @OneToOne(() => WebsiteSSL, ssl => ssl.website, { cascade: true })
    ssl: WebsiteSSL;

    @OneToOne(() => WebsitePerformance, performance => performance.website, { cascade: true })
    performance: WebsitePerformance;

    @OneToMany(() => WebsiteAnalytics, analytics => analytics.website, { cascade: true })
    analytics: WebsiteAnalytics[];

    @OneToMany(() => WebsiteBackup, backup => backup.website, { cascade: true })
    backups: WebsiteBackup[];

    @OneToMany(() => WebsiteActivity, activity => activity.website, { cascade: true })
    activities: WebsiteActivity[];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
