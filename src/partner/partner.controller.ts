import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { PartnerService } from './partner.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.PARTNER)
@Controller('partner')
export class PartnerController {
  constructor(private readonly partnerService: PartnerService) {}

  @Get('dashboard')
  getDashboard() {
    return this.partnerService.getDashboardData();
  }

  @Get('clients')
  getClients() {
    return this.partnerService.getClients();
  }

  @Post('withdraw')
  submitWithdrawal(@Body('amount') amount: number) {
    return this.partnerService.submitWithdrawal(amount);
  }

  @Get('withdrawals')
  getWithdrawals() {
    return this.partnerService.getWithdrawalHistory();
  }

  @Get('marketing-materials')
  getMarketingMaterials() {
    return this.partnerService.getMarketingMaterials();
  }

  @Get('leaderboard')
  getLeaderboard() {
    return this.partnerService.getLeaderboard();
  }
}
