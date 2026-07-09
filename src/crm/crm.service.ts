import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CrmService {
  private leads = [
    { id: 'l1', name: 'Kabir Ahmed', company: 'Dhaka Builders', email: 'kabir@dhakabuilders.com', status: 'New', score: 85, source: 'Facebook Ads' },
    { id: 'l2', name: 'Zeeshan Khan', company: 'Chittagong Shipping', email: 'zeeshan@ctgshipping.net', status: 'Contacted', score: 62, source: 'Google Search' },
    { id: 'l3', name: 'Sarah Miller', company: 'Apex Tech London', email: 'sarah@apextech.co.uk', status: 'Qualified', score: 94, source: 'Referral' },
    { id: 'l4', name: 'Rahat Chowdhury', company: 'Chowdhury Garments', email: 'rahat@chowdhurygarments.com', status: 'Proposal Sent', score: 79, source: 'LinkedIn Outbound' },
  ];

  private pipelineStages = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];

  getDashboardData() {
    return {
      kpis: {
        newLeads: this.leads.filter((l) => l.status === 'New').length,
        followUps: 18,
        activeDeals: 24,
        closedDeals: 142,
      },
    };
  }

  getPipeline() {
    // Group leads by their pipeline stage
    const board = {};
    this.pipelineStages.forEach((stage) => {
      board[stage] = this.leads.filter((l) => l.status === stage);
    });
    return { stages: this.pipelineStages, board };
  }

  moveLeadStage(leadId: string, targetStage: string) {
    if (!this.pipelineStages.includes(targetStage)) {
      throw new NotFoundException(`Invalid stage: ${targetStage}`);
    }
    const lead = this.leads.find((l) => l.id === leadId);
    if (!lead) {
      throw new NotFoundException('Lead not found');
    }
    lead.status = targetStage;
    return { success: true, lead };
  }

  getCustomerRecords() {
    return [
      {
        id: 'rec-1',
        clientName: 'Al-Farhan Tech',
        websitePlan: 'Premium Enterprise',
        domain: 'al-farhantech.com',
        history: [
          { date: '2026-01-12', event: 'Account created' },
          { date: '2026-02-12', event: 'Web design finalized' },
          { date: '2026-05-12', event: 'Upgraded to Enterprise' },
        ],
      },
    ];
  }

  getReports() {
    return {
      conversionRate: 4.8, // percentage
      leadSources: [
        { source: 'Facebook Ads', value: 45 },
        { source: 'Google Search', value: 30 },
        { source: 'Referrals', value: 15 },
        { source: 'LinkedIn', value: 10 },
      ],
      agentPerformance: [
        { agentName: 'Tamim Rahman', dealsClosed: 14, revenueGenerated: 32000 },
        { agentName: 'Sajid Iqbal', dealsClosed: 11, revenueGenerated: 25000 },
        { agentName: 'Nusrat Jahan', dealsClosed: 9, revenueGenerated: 18500 },
      ],
    };
  }
}
