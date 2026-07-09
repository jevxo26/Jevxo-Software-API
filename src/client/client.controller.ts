import { Controller, Get, Post, Patch, Body, UseGuards, Request } from '@nestjs/common';
import { ClientService } from './client.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CLIENT)
@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Get('dashboard')
  getDashboard(@Request() req) {
    return this.clientService.getDashboardData(req.user.sub || req.user.id);
  }

  @Get('billing')
  getBilling() {
    return this.clientService.getBilling();
  }

  @Post('subscription/transfer')
  transferSubscription(@Body() transferDto: any) {
    return this.clientService.transferSubscription(transferDto);
  }

  // Marketing Hub Sub-Module APIs

  @Get('marketing/social/posts')
  getSocialPosts() {
    return this.clientService.getSocialPosts();
  }

  @Post('marketing/social/posts')
  scheduleSocialPost(@Body() postDto: any) {
    return this.clientService.scheduleSocialPost(postDto);
  }

  @Get('marketing/ads/ctr')
  getAdPerformance() {
    return this.clientService.getAdPerformance();
  }

  @Patch('marketing/ads/budget')
  updateAdBudget(@Body() budgetsDto: any) {
    return this.clientService.updateAdBudget(budgetsDto);
  }

  @Post('marketing/broadcast')
  sendBroadcast(@Body() broadcastDto: any) {
    return this.clientService.sendBroadcast(broadcastDto);
  }

  @Get('marketing/broadcasts')
  getBroadcasts() {
    return this.clientService.getBroadcasts();
  }

  @Get('marketing/seo/keywords')
  getSeoKeywords() {
    return this.clientService.getSeoKeywords();
  }

  @Get('marketing/funnels')
  getLandingPageTemplates() {
    return this.clientService.getLandingPageTemplates();
  }

  @Post('marketing/ai/copy')
  generateAiCopy(@Body('prompt') prompt: string) {
    return this.clientService.generateAiCopy(prompt);
  }

  @Get('marketing/reviews')
  getReviews() {
    return this.clientService.getReviews();
  }

  @Get('marketing/referrals')
  getLoyaltyPoints() {
    return this.clientService.getLoyaltyPoints();
  }

  @Get('marketing/assets')
  getAssets() {
    return this.clientService.getAssets();
  }
}
