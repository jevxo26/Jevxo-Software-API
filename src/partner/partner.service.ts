import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PartnerService {
  private withdrawals = [
    { id: 'w-201', amount: 450, status: 'Completed', date: '2026-06-15' },
    { id: 'w-202', amount: 800, status: 'Pending', date: '2026-07-02' },
  ];

  getDashboardData() {
    return {
      kpis: {
        clientsAdded: 28,
        revenueGenerated: 54000,
        commissionEarned: 8100,
        availableBalance: 6850,
      },
    };
  }

  getClients() {
    return {
      active: [
        { name: 'Sylhet Foods', plan: 'Starter', status: 'Active', addedDate: '2026-04-10' },
        { name: 'Dhaka Apparel', plan: 'Growth', status: 'Active', addedDate: '2026-05-18' },
      ],
      renewalsUpcoming: [
        { name: 'Rajshahi Mangoes Co.', plan: 'Starter', renewsInDays: 14 },
      ],
      expired: [
        { name: 'Barisal Tours', plan: 'Starter', expiredOn: '2026-06-01' },
      ],
    };
  }

  submitWithdrawal(amount: number) {
    if (amount <= 0) {
      throw new BadRequestException('Amount must be greater than zero');
    }
    const newRequest = {
      id: `w-${this.withdrawals.length + 201}`,
      amount,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };
    this.withdrawals.push(newRequest);
    return { success: true, withdrawal: newRequest };
  }

  getWithdrawalHistory() {
    return this.withdrawals;
  }

  getMarketingMaterials() {
    return [
      { type: 'Banner', title: 'Jevxo Platform Overview - 1200x630', downloadUrl: 'https://jevxo.com/assets/promo/banner_overview.png' },
      { type: 'Flyer', title: 'Start your agency package PDF', downloadUrl: 'https://jevxo.com/assets/promo/flyer_agency.pdf' },
      { type: 'Video', title: 'Jevxo Ecosystem Promotion Video MP4', downloadUrl: 'https://jevxo.com/assets/promo/promo_video.mp4' },
    ];
  }

  getLeaderboard() {
    return [
      { rank: 1, name: 'ByteCraft Solutions', country: 'BD', clientsCount: 54, points: 5400 },
      { rank: 2, name: 'Vertex Marketing UK', country: 'GB', clientsCount: 42, points: 4200 },
      { rank: 3, name: 'Sajid & Co. Agency', country: 'BD', clientsCount: 28, points: 2800 },
    ];
  }
}
