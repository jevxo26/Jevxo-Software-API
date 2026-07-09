import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('dashboard')
  getDashboard() {
    return this.adminService.getDashboardData();
  }

  @Get('clients')
  getClients(@Query('search') search?: string, @Query('status') status?: string) {
    return this.adminService.getClients(search, status);
  }

  @Post('clients/:id/suspend')
  suspendClient(@Param('id') id: string) {
    return this.adminService.setClientStatus(id, 'Suspended');
  }

  @Post('clients/:id/activate')
  activateClient(@Param('id') id: string) {
    return this.adminService.setClientStatus(id, 'Active');
  }

  @Get('subscriptions')
  getSubscriptions() {
    return this.adminService.getSubscriptions();
  }

  @Get('hosting')
  getHosting() {
    return this.adminService.getHostingMetrics();
  }

  @Get('revenue')
  getRevenue() {
    return this.adminService.getRevenueBreakdown();
  }

  @Post('products')
  createProduct(@Body() productDto: any) {
    return this.adminService.createProduct(productDto);
  }

  @Patch('products/:id/toggle')
  toggleProduct(@Param('id') id: string) {
    return this.adminService.toggleProduct(id);
  }

  @Get('support')
  getSupport() {
    return this.adminService.getSupportTickets();
  }
}
