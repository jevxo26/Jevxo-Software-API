import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { UsersService } from './users/users.service';
import { ClientService } from './client/client.service';
import { WebsiteService } from './website/website.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AppService implements OnApplicationBootstrap {
  private readonly logger = new Logger(AppService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly clientService: ClientService,
    private readonly websiteService: WebsiteService,
  ) {}

  getHello(): string {
    return 'Hello World!';
  }

  async onApplicationBootstrap() {
    this.logger.log('Checking database and seeding if necessary...');
    try {
      // 1. Seed Users
      const existingUsers = await this.usersService.findAll();
      let adminUser = existingUsers.find(u => u.email === 'admin@jevxo.com');

      if (existingUsers.length === 0) {
        this.logger.log('No users found. Seeding default workspace users...');
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash('password123', salt);

        const defaultUsers = [
          { name: 'Farhan Aftab', email: 'admin@jevxo.com', roleId: 1 },
          { name: 'CRM Manager', email: 'crm@jevxo.com', roleId: 2 },
          { name: 'HR Manager', email: 'hr@jevxo.com', roleId: 3 },
          { name: 'Country Partner', email: 'partner_bd@jevxo.com', roleId: 4 },
          { name: 'Sales Agent', email: 'agent_09@jevxo.com', roleId: 5 },
          { name: 'Client Owner', email: 'client_client@jevxo.com', roleId: 6 },
        ];

        for (const userData of defaultUsers) {
          const user = await this.usersService.create({
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            roleId: userData.roleId,
            status: 'ACTIVE',
          });
          if (userData.email === 'admin@jevxo.com') {
            adminUser = user;
          }
          this.logger.log(`Seeded user: ${userData.email}`);
        }
      } else {
        this.logger.log('Users already exist. Skipping user seeding.');
      }

      // Ensure we have a valid adminUser ID to link clients to
      if (!adminUser && existingUsers.length > 0) {
        adminUser = existingUsers[0];
      }

      // 2. Seed Clients
      if (adminUser) {
        const existingClients = await this.clientRepositoryFindAll();
        if (existingClients.length === 0) {
          this.logger.log('No clients found. Seeding default clients...');
          const defaultClients = [
            { id: '16928e3b-9a4f-4b08-8e68-3e1176b6b001', companyName: 'Apex Group Ltd', contactPerson: 'John Doe', phone: '+8801700000001', email: 'apex@jevxo.com', status: 'ACTIVE' },
            { id: '16928e3b-9a4f-4b08-8e68-3e1176b6b002', companyName: 'Vortex Agency Ltd', contactPerson: 'Jane Doe', phone: '+447911122233', email: 'vortex@jevxo.com', status: 'ACTIVE' },
            { id: '16928e3b-9a4f-4b08-8e68-3e1176b6b003', companyName: 'Greenfield Biotech', contactPerson: 'Robert Smith', phone: '+12025550143', email: 'greenfield@jevxo.com', status: 'ACTIVE' },
            { id: '16928e3b-9a4f-4b08-8e68-3e1176b6b004', companyName: 'Sands Real Estate', contactPerson: 'Ahmed Al-Mansoori', phone: '+97140000001', email: 'sands@jevxo.com', status: 'ACTIVE' }, // Status matches 'Active'
            { id: '16928e3b-9a4f-4b08-8e68-3e1176b6b005', companyName: 'Apex Analytics Asia', contactPerson: 'Lee Min', phone: '+6560000001', email: 'analytics@jevxo.com', status: 'SUSPENDED' },
          ];

          for (const clientData of defaultClients) {
            await this.clientService.create({
              userId: adminUser.id,
              companyName: clientData.companyName,
              contactPerson: clientData.contactPerson,
              phone: clientData.phone,
              email: clientData.email,
              status: clientData.status,
            });
            this.logger.log(`Seeded client: ${clientData.companyName}`);
          }
        } else {
          this.logger.log('Clients already exist. Skipping client seeding.');
        }
      }

      // 3. Seed Websites
      const existingWebsites = await this.websiteService.findAll();
      if (existingWebsites.length === 0) {
        this.logger.log('No websites found. Seeding default websites...');
        const defaultWebsites = [
          {
            clientId: '16928e3b-9a4f-4b08-8e68-3e1176b6b001',
            name: 'Apex Group Site',
            domain: 'apexgroup.com',
            type: 'Business',
            status: 'ACTIVE',
            hosting: { server: '104.21.43.18', storage: '42 GB', bandwidth: '1.1 TB', status: 'ACTIVE' },
            websiteDomain: { domainName: 'apexgroup.com', registrar: 'Namecheap', expiryDate: new Date('2026-12-14'), status: 'ACTIVE' },
            ssl: { provider: "Let's Encrypt", issueDate: new Date('2026-01-01'), expiryDate: new Date('2026-12-14'), status: 'Valid' },
            performance: { speedScore: 92, seoScore: 90, securityScore: 88, uptime: 99.98 }
          },
          {
            clientId: '16928e3b-9a4f-4b08-8e68-3e1176b6b002',
            name: 'Vortex Agency Site',
            domain: 'vortexagency.co.uk',
            type: 'Agency',
            status: 'ACTIVE',
            hosting: { server: '172.67.142.92', storage: '35 GB', bandwidth: '850 GB', status: 'ACTIVE' },
            websiteDomain: { domainName: 'vortexagency.co.uk', registrar: 'GoDaddy', expiryDate: new Date('2026-11-20'), status: 'ACTIVE' },
            ssl: { provider: "Sectigo", issueDate: new Date('2026-02-01'), expiryDate: new Date('2026-11-20'), status: 'Valid' },
            performance: { speedScore: 88, seoScore: 95, securityScore: 85, uptime: 99.95 }
          },
          {
            clientId: '16928e3b-9a4f-4b08-8e68-3e1176b6b003',
            name: 'Greenfield Biotech Site',
            domain: 'greenfieldbio.com',
            type: 'E-commerce',
            status: 'ACTIVE',
            hosting: { server: '104.22.8.22', storage: '60 GB', bandwidth: '1.8 TB', status: 'ACTIVE' },
            websiteDomain: { domainName: 'greenfieldbio.com', registrar: 'Namecheap', expiryDate: new Date('2026-07-28'), status: 'ACTIVE' },
            ssl: { provider: "Let's Encrypt", issueDate: new Date('2026-04-28'), expiryDate: new Date('2026-07-28'), status: 'Expiring' },
            performance: { speedScore: 94, seoScore: 88, securityScore: 90, uptime: 99.99 }
          },
          {
            clientId: '16928e3b-9a4f-4b08-8e68-3e1176b6b004',
            name: 'Sands Real Estate Site',
            domain: 'sandsrealestate.ae',
            type: 'Portfolio',
            status: 'ACTIVE',
            hosting: { server: '104.21.90.101', storage: '12 GB', bandwidth: '200 GB', status: 'ACTIVE' },
            websiteDomain: { domainName: 'sandsrealestate.ae', registrar: 'Dynadot', expiryDate: new Date('2027-01-05'), status: 'ACTIVE' },
            ssl: { provider: "DigiCert", issueDate: new Date('2026-01-05'), expiryDate: new Date('2027-01-05'), status: 'Valid' },
            performance: { speedScore: 85, seoScore: 82, securityScore: 80, uptime: 99.9 }
          },
          {
            clientId: '16928e3b-9a4f-4b08-8e68-3e1176b6b005',
            name: 'Apex Analytics Asia Site',
            domain: 'apexanalytics.sg',
            type: 'SaaS',
            status: 'SUSPENDED',
            hosting: { server: '172.67.8.44', storage: '8 GB', bandwidth: '120 GB', status: 'SUSPENDED' },
            websiteDomain: { domainName: 'apexanalytics.sg', registrar: 'Namecheap', expiryDate: new Date('2026-06-30'), status: 'ACTIVE' },
            ssl: { provider: "Let's Encrypt", issueDate: new Date('2026-03-30'), expiryDate: new Date('2026-06-30'), status: 'Expired' },
            performance: { speedScore: 91, seoScore: 94, securityScore: 89, uptime: 99.97 }
          }
        ];

        for (const websiteData of defaultWebsites) {
          await this.websiteService.create(websiteData);
          this.logger.log(`Seeded website: ${websiteData.domain}`);
        }
      } else {
        this.logger.log('Websites already exist. Skipping website seeding.');
      }
    } catch (error) {
      this.logger.error('Error during database seeding:', error);
    }
  }

  // Helper method to query clients directly
  private async clientRepositoryFindAll() {
    try {
      return await this.clientService.findAll();
    } catch (e) {
      return [];
    }
  }
}
