import { Controller, Get, Patch, Body, Param, UseGuards } from '@nestjs/common';
import { CrmService } from './crm.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CRM)
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('dashboard')
  getDashboard() {
    return this.crmService.getDashboardData();
  }

  @Get('pipeline')
  getPipeline() {
    return this.crmService.getPipeline();
  }

  @Patch('pipeline/:id')
  moveLeadStage(@Param('id') id: string, @Body('status') status: string) {
    return this.crmService.moveLeadStage(id, status);
  }

  @Get('records')
  getCustomerRecords() {
    return this.crmService.getCustomerRecords();
  }

  @Get('reports')
  getReports() {
    return this.crmService.getReports();
  }
}
