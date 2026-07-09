import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class SalesService {
  private agentLeads = [
    { id: 'al-301', name: 'Zaman Group', email: 'contact@zamangroup.com', status: 'Follow Up', value: 3500 },
  ];

  private meetings = [
    { id: 'm-401', clientName: 'Zaman Group', time: '2026-07-10 11:00 AM', agenda: 'Introduce Jevxo CMS packages', notes: '' },
  ];

  getDashboardData() {
    return {
      kpis: {
        dailyTargetProgressPercent: 65,
        monthlyTargetProgressPercent: 42,
        earnedCommission: 1250,
        pendingCommission: 450,
      },
      achievements: [
        { title: 'Bronze Dealmaker', unlocked: true, date: '2026-06-12' },
        { title: 'Silver Dealmaker', unlocked: true, date: '2026-07-01' },
        { title: 'Gold Dealmaker', unlocked: false, requirement: 'Generate 10k USD in one month' },
      ],
    };
  }

  addLead(leadDto: any) {
    const newLead = {
      id: `al-${this.agentLeads.length + 301}`,
      name: leadDto.name,
      email: leadDto.email,
      status: 'New',
      value: leadDto.value || 1000,
    };
    this.agentLeads.push(newLead);
    return newLead;
  }

  updateLeadStatus(leadId: string, status: string) {
    const lead = this.agentLeads.find((l) => l.id === leadId);
    if (!lead) {
      throw new BadRequestException('Lead not found');
    }
    lead.status = status;
    return { success: true, lead };
  }

  getCommissions() {
    return {
      earned: [
        { month: 'June', amount: 800 },
        { month: 'July', amount: 450 },
      ],
      pending: [
        { leadName: 'Zaman Group', expectedCommission: 150 },
      ],
    };
  }

  scheduleMeeting(meetingDto: any) {
    const newMeeting = {
      id: `m-${this.meetings.length + 401}`,
      clientName: meetingDto.clientName,
      time: meetingDto.time,
      agenda: meetingDto.agenda,
      notes: '',
    };
    this.meetings.push(newMeeting);
    return newMeeting;
  }

  getMeetings() {
    return this.meetings;
  }

  getBattleArena() {
    return {
      leaderboard: [
        { rank: 1, name: 'Sajid Iqbal', xp: 5400, rankMovement: 'Up' },
        { rank: 2, name: 'Imran Khan', xp: 4800, rankMovement: 'Same' },
        { rank: 3, name: 'Kamrul Hasan', xp: 3200, rankMovement: 'Down' },
      ],
      currentAgentRank: 2,
      currentAgentXp: 4800,
      nextRankXp: 6000,
    };
  }
}
