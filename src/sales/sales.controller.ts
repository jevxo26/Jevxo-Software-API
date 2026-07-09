import { Controller, Get, Post, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { SalesService } from './sales.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.SALES)
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Get('dashboard')
  getDashboard() {
    return this.salesService.getDashboardData();
  }

  @Post('leads')
  addLead(@Body() leadDto: any) {
    return this.salesService.addLead(leadDto);
  }

  @Patch('leads/:id/status')
  updateLeadStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.salesService.updateLeadStatus(id, status);
  }

  @Get('commissions')
  getCommissions() {
    return this.salesService.getCommissions();
  }

  @Post('meetings')
  scheduleMeeting(@Body() meetingDto: any) {
    return this.salesService.scheduleMeeting(meetingDto);
  }

  @Get('meetings')
  getMeetings() {
    return this.salesService.getMeetings();
  }

  @Get('battle-arena')
  getBattleArena() {
    return this.salesService.getBattleArena();
  }
}
