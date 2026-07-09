import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class AdminService {
  private products = [
    { id: '1', name: 'JEVXO Web Builder', category: 'Website', enabled: true },
    { id: '2', name: 'JEVXO Premium Hosting', category: 'Hosting', enabled: true },
    { id: '3', name: 'JEVXO CRM Suite', category: 'CRM', enabled: false },
  ];

  private clients = [
    { id: 'c1', name: 'Al-Farhan Tech', email: 'farhan@tech.com', country: 'BD', status: 'Active', plan: 'Enterprise' },
    { id: 'c2', name: 'Global Retailers', email: 'retail@global.com', country: 'US', status: 'Suspended', plan: 'Growth' },
    { id: 'c3', name: 'Dacca Foodies', email: 'dacca@food.com', country: 'BD', status: 'Trial', plan: 'Starter' },
  ];

  getDashboardData() {
    return {
      kpis: {
        totalClients: this.clients.length,
        totalRevenue: 245300,
        activeWebsites: 1420,
        activeCountries: 12,
        activePartners: 34,
        activeAgents: 89,
        activeEmployees: 56,
        activeHostingAccounts: 980,
      },
      trends: {
        clientsGrowth: [100, 110, 115, 120, 130, 142],
        revenueTrend: [18000, 20000, 22000, 23500, 24100, 24530],
      },
      mapHeatmap: [
        { country: 'BD', clientCount: 150, revenue: 85000, websites: 230, partners: 12 },
        { country: 'US', clientCount: 450, revenue: 120000, websites: 610, partners: 15 },
        { country: 'GB', clientCount: 95, revenue: 40300, websites: 140, partners: 7 },
      ],
      aiInsights: [
        { type: 'growth', message: 'Bangladesh (BD) is growing at 32% MoM. Suggest adding localized country partners.' },
        { type: 'product', message: 'Premium Hosting sales rose 18% after SSL automation. Consider bundles.' },
      ],
    };
  }

  getClients(search?: string, status?: string) {
    let filtered = [...this.clients];
    if (search) {
      filtered = filtered.filter(
        (c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()),
      );
    }
    if (status) {
      filtered = filtered.filter((c) => c.status.toLowerCase() === status.toLowerCase());
    }
    return filtered;
  }

  setClientStatus(id: string, status: 'Active' | 'Suspended') {
    const client = this.clients.find((c) => c.id === id);
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    client.status = status;
    return { success: true, client };
  }

  getSubscriptions() {
    return {
      active: this.clients.filter((c) => c.status === 'Active'),
      suspended: this.clients.filter((c) => c.status === 'Suspended'),
      renewalDue: [
        { clientId: 'c3', domain: 'daccafoodies.com', daysRemaining: 5 },
      ],
      trial: this.clients.filter((c) => c.status === 'Trial'),
    };
  }

  getHostingMetrics() {
    return {
      storageUsage: { usedGb: 750, totalGb: 1000, percentage: 75 },
      bandwidthUsage: { usedTb: 14.5, totalTb: 20.0, percentage: 72.5 },
      domains: [
        { name: 'al-farhantech.com', sslStatus: 'Valid', expires: '2027-01-12' },
        { name: 'globalretailers.com', sslStatus: 'Expiring', expires: '2026-07-20' },
      ],
    };
  }

  getRevenueBreakdown() {
    return {
      dailyRevenue: [
        { date: '2026-07-07', amount: 4500 },
        { date: '2026-07-08', amount: 5200 },
        { date: '2026-07-09', amount: 6100 },
      ],
      monthlyRevenue: [
        { month: 'May', amount: 120000 },
        { month: 'June', amount: 125300 },
      ],
      countryRevenue: [
        { country: 'US', share: 48.9 },
        { country: 'BD', share: 34.6 },
        { country: 'Others', share: 16.5 },
      ],
      productRevenue: [
        { product: 'Websites', share: 60 },
        { product: 'Hosting', share: 25 },
        { product: 'Marketing', share: 15 },
      ],
    };
  }

  createProduct(productDto: any) {
    const newProduct = {
      id: String(this.products.length + 1),
      name: productDto.name,
      category: productDto.category || 'General',
      enabled: true,
    };
    this.products.push(newProduct);
    return newProduct;
  }

  toggleProduct(id: string) {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    product.enabled = !product.enabled;
    return { success: true, product };
  }

  getSupportTickets() {
    return {
      tickets: [
        { id: 'T-1001', subject: 'Server Down: Error 502', priority: 'High', status: 'Open' },
        { id: 'T-1002', subject: 'Domain transfer failed', priority: 'Medium', status: 'In Progress' },
      ],
      escalations: [
        { ticketId: 'T-1001', department: 'DevOps', durationOpenMinutes: 45 },
      ],
    };
  }
}
