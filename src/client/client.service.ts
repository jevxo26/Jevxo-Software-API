import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ClientService {
  private posts = [
    { id: 'p-1', platform: 'Facebook', content: 'Transform your business with Jevxo Cloud Operating System!', scheduledTime: '2026-07-10 10:00 AM', status: 'Scheduled' },
    { id: 'p-2', platform: 'Instagram', content: 'Vibrant, glassmorphic UI templates now live on Jevxo.', scheduledTime: '2026-07-11 02:00 PM', status: 'Scheduled' },
  ];

  private campaignBudgets = {
    facebookAds: 350, // USD
    googleAds: 500, // USD
  };

  private broadcasts = [
    { id: 'b-1', channel: 'WhatsApp', recipientSegment: 'VIP Clients', message: 'Hello! Check out our new Marketing Hub tools.', status: 'Sent', date: '2026-07-08' },
  ];

  getDashboardData(userId: string) {
    return {
      clientId: `JEVXO-BD-${userId.substring(0, 6).toUpperCase()}`,
      subscription: {
        status: 'Active',
        plan: 'Enterprise',
        expires: '2027-01-12',
        websiteStatus: 'Online',
        hostingStatus: 'Healthy',
      },
      healthScores: {
        speed: 94,
        security: 98,
        seo: 89,
        overallGrowthScore: 92,
      },
    };
  }

  getBilling() {
    return {
      invoices: [
        { id: 'INV-78601', date: '2026-06-12', amount: 150.0, status: 'Paid', downloadUrl: 'https://jevxo.com/invoices/78601.pdf' },
        { id: 'INV-79642', date: '2026-07-12', amount: 150.0, status: 'Unpaid', downloadUrl: 'https://jevxo.com/invoices/79642.pdf' },
      ],
      paymentHistory: [
        { date: '2026-06-12', amount: 150.0, method: 'Stripe Credit Card' },
        { date: '2026-05-12', amount: 150.0, method: 'Stripe Credit Card' },
      ],
    };
  }

  transferSubscription(transferDto: any) {
    if (!transferDto.sourceDomain || !transferDto.targetDomain) {
      throw new BadRequestException('Source and target domains are required');
    }
    return {
      success: true,
      message: `Subscription transfer successfully initiated from ${transferDto.sourceDomain} to ${transferDto.targetDomain}.`,
    };
  }

  // Marketing Hub Sub-modules

  getSocialPosts() {
    return this.posts;
  }

  scheduleSocialPost(postDto: any) {
    if (!postDto.platform || !postDto.content || !postDto.scheduledTime) {
      throw new BadRequestException('Platform, content, and scheduled time are required');
    }
    const newPost = {
      id: `p-${this.posts.length + 1}`,
      platform: postDto.platform,
      content: postDto.content,
      scheduledTime: postDto.scheduledTime,
      status: 'Scheduled',
    };
    this.posts.push(newPost);
    return newPost;
  }

  getAdPerformance() {
    return {
      campaigns: [
        { platform: 'Facebook Ads', ctrPercent: 3.4, cpcUsd: 0.45, roasMultiplier: 4.2, spent: 180 },
        { platform: 'Google Ads', ctrPercent: 4.8, cpcUsd: 0.85, roasMultiplier: 3.8, spent: 320 },
      ],
      budgets: this.campaignBudgets,
    };
  }

  updateAdBudget(budgetsDto: any) {
    if (budgetsDto.facebookAds !== undefined) this.campaignBudgets.facebookAds = budgetsDto.facebookAds;
    if (budgetsDto.googleAds !== undefined) this.campaignBudgets.googleAds = budgetsDto.googleAds;
    return { success: true, budgets: this.campaignBudgets };
  }

  sendBroadcast(broadcastDto: any) {
    if (!broadcastDto.channel || !broadcastDto.message || !broadcastDto.segment) {
      throw new BadRequestException('Channel, message, and segment are required');
    }
    const newBroadcast = {
      id: `b-${this.broadcasts.length + 1}`,
      channel: broadcastDto.channel,
      recipientSegment: broadcastDto.segment,
      message: broadcastDto.message,
      status: 'Sent',
      date: new Date().toISOString().split('T')[0],
    };
    this.broadcasts.push(newBroadcast);
    return newBroadcast;
  }

  getBroadcasts() {
    return this.broadcasts;
  }

  getSeoKeywords() {
    return {
      healthScore: 89,
      keywords: [
        { word: 'digital operating system', rank: 3, volume: 1200, trend: 'Up' },
        { word: 'business SaaS panel', rank: 5, volume: 850, trend: 'Up' },
        { word: 'affordable cloud hosting', rank: 14, volume: 4300, trend: 'Down' },
      ],
    };
  }

  getLandingPageTemplates() {
    return [
      { id: 'temp-1', name: 'SaaS Lead Capture', category: 'Technology', thumbnail: 'https://jevxo.com/templates/saas.png' },
      { id: 'temp-2', name: 'Restaurant Booking Promo', category: 'Food & Dining', thumbnail: 'https://jevxo.com/templates/restaurant.png' },
    ];
  }

  generateAiCopy(prompt: string) {
    if (!prompt) {
      throw new BadRequestException('Prompt is required');
    }
    return {
      prompt,
      generatedCopy: `[AI Generated Copy for Jevxo Marketing Hub]\n🚀 Level up your business! ${prompt} with our premium dark-themed SaaS dashboards. Clean components, instant analytics, and seamless workflows. #SaaS #Jevxo #UIUX`,
    };
  }

  getReviews() {
    return {
      sentimentScore: 94, // Out of 100
      aggregatedReviews: [
        { source: 'Google', author: 'Aftab Farhan', rating: 5, text: 'The glassmorphic dashboard interface looks premium and is fast.', date: '2026-07-05' },
        { source: 'Facebook', author: 'Md. Shahid Hasan', rating: 5, text: 'Awesome marketing automation capabilities!', date: '2026-07-06' },
      ],
    };
  }

  getLoyaltyPoints() {
    return {
      loyaltyPoints: 3450,
      referralLink: 'https://jevxo.com/ref?code=BD001F',
      rewardsUnlocked: [
        { reward: '1 Month Free Hosting', pointsCost: 1000, unlocked: true },
        { reward: 'Premium SEO Toolkit Upgrade', pointsCost: 3000, unlocked: true },
        { reward: 'Custom Domain SSL Free', pointsCost: 5000, unlocked: false },
      ],
    };
  }

  getAssets() {
    return [
      { name: 'Brand Logo SVG', size: '15 KB', type: 'vector', downloadUrl: 'https://jevxo.com/assets/brand/logo.svg' },
      { name: 'SaaS Dashboard Screenshot HD', size: '1.2 MB', type: 'image', downloadUrl: 'https://jevxo.com/assets/brand/dashboard.png' },
    ];
  }
}
