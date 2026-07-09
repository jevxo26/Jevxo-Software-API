import { Controller, Get, Post, Patch, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { HrService } from './hr.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../users/user.entity';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.HR)
@Controller('hr')
export class HrController {
  constructor(private readonly hrService: HrService) {}

  @Get('dashboard')
  getDashboard() {
    return this.hrService.getDashboardData();
  }

  @Get('employees')
  getEmployees(@Query('department') department?: string) {
    return this.hrService.getEmployees(department);
  }

  @Post('attendance/check-in')
  checkIn(@Request() req) {
    return this.hrService.checkIn(req.user.sub || req.user.id);
  }

  @Post('attendance/check-out')
  checkOut(@Request() req) {
    return this.hrService.checkOut(req.user.sub || req.user.id);
  }

  @Get('attendance/history')
  getAttendanceHistory(@Request() req) {
    return this.hrService.getAttendanceHistory(req.user.sub || req.user.id);
  }

  @Post('leaves/apply')
  applyLeave(@Request() req, @Body() leaveDto: any) {
    return this.hrService.applyLeave(req.user.sub || req.user.id, leaveDto);
  }

  @Get('leaves/pending')
  getPendingLeaves() {
    return this.hrService.getPendingLeaves();
  }

  @Patch('leaves/:id/approve')
  approveLeave(@Param('id') id: string, @Body('approve') approve: boolean) {
    return this.hrService.approveLeave(id, approve);
  }

  @Get('payroll')
  getPayroll() {
    return this.hrService.getPayroll();
  }

  @Get('interns/evaluation')
  getInternEvaluations() {
    return this.hrService.getInternEvaluations();
  }
}
