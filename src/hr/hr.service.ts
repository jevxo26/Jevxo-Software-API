import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class HrService {
  private employees = [
    { id: 'emp1', name: 'Md. Shahid Hasan', department: 'Executive', position: 'Founder & CEO', role: 'admin', type: 'Full-time' },
    { id: 'emp2', name: 'Aftab Farhan', department: 'Engineering', position: 'Lead Developer', role: 'crm', type: 'Full-time' },
    { id: 'emp3', name: 'Tanzina Sultana', department: 'Design', position: 'Senior UI/UX Designer', role: 'client', type: 'Full-time' },
    { id: 'emp4', name: 'Imran Khan', department: 'Marketing', position: 'Social Media Manager', role: 'sales', type: 'Intern' },
  ];

  private attendanceLogs = [
    { employeeId: 'emp1', date: '2026-07-09', checkIn: '09:05 AM', checkOut: '06:00 PM', status: 'Present' },
    { employeeId: 'emp2', date: '2026-07-09', checkIn: '09:12 AM', checkOut: '06:05 PM', status: 'Present' },
  ];

  private leaves = [
    { id: 'l-101', employeeId: 'emp3', employeeName: 'Tanzina Sultana', leaveType: 'Sick Leave', startDate: '2026-07-10', endDate: '2026-07-12', status: 'Pending' },
  ];

  getDashboardData() {
    return {
      kpis: {
        totalEmployees: this.employees.length,
        attendanceTodayPercent: 88,
        pendingLeaves: this.leaves.filter((l) => l.status === 'Pending').length,
        payrollCurrentMonthUsd: 14200,
      },
    };
  }

  getEmployees(dept?: string) {
    if (dept) {
      return this.employees.filter((e) => e.department.toLowerCase() === dept.toLowerCase());
    }
    return this.employees;
  }

  checkIn(employeeId: string) {
    const today = new Date().toISOString().split('T')[0];
    const newLog = {
      employeeId,
      date: today,
      checkIn: new Date().toLocaleTimeString(),
      checkOut: '',
      status: 'Present',
    };
    this.attendanceLogs.push(newLog);
    return { success: true, log: newLog };
  }

  checkOut(employeeId: string) {
    const today = new Date().toISOString().split('T')[0];
    const log = this.attendanceLogs.find((l) => l.employeeId === employeeId && l.date === today);
    if (!log) {
      throw new NotFoundException('No check-in log found for today');
    }
    log.checkOut = new Date().toLocaleTimeString();
    return { success: true, log };
  }

  getAttendanceHistory(employeeId: string) {
    return this.attendanceLogs.filter((l) => l.employeeId === employeeId);
  }

  applyLeave(employeeId: string, leaveDto: any) {
    const employee = this.employees.find((e) => e.id === employeeId);
    const newLeave = {
      id: `l-${this.leaves.length + 101}`,
      employeeId,
      employeeName: employee ? employee.name : 'Unknown Employee',
      leaveType: leaveDto.leaveType,
      startDate: leaveDto.startDate,
      endDate: leaveDto.endDate,
      status: 'Pending',
    };
    this.leaves.push(newLeave);
    return newLeave;
  }

  getPendingLeaves() {
    return this.leaves.filter((l) => l.status === 'Pending');
  }

  approveLeave(leaveId: string, approve: boolean) {
    const leave = this.leaves.find((l) => l.id === leaveId);
    if (!leave) {
      throw new NotFoundException('Leave application not found');
    }
    leave.status = approve ? 'Approved' : 'Rejected';
    return { success: true, leave };
  }

  getPayroll() {
    return [
      { employeeId: 'emp1', name: 'Md. Shahid Hasan', baseSalary: 5000, allowance: 1000, deduction: 0, netSalary: 6000 },
      { employeeId: 'emp2', name: 'Aftab Farhan', baseSalary: 4000, allowance: 500, deduction: 100, netSalary: 4400 },
      { employeeId: 'emp3', name: 'Tanzina Sultana', baseSalary: 3500, allowance: 300, deduction: 0, netSalary: 3800 },
    ];
  }

  getInternEvaluations() {
    return [
      {
        internId: 'emp4',
        name: 'Imran Khan',
        assignedTo: 'Md. Shahid Hasan',
        role: 'Marketing Intern',
        growthScorePercent: 78,
        skillsEvaluations: {
          socialScheduler: 'Excellent',
          communication: 'Good',
          copywriting: 'Satisfactory',
        },
      },
    ];
  }
}
