import { Component, inject } from '@angular/core';
import { PageHeader } from '../../core/ui/page-header/page-header';
import { StatCard } from '../../core/ui/stat-card/stat-card';
import { DataTable, DataTableColumn } from '../../core/ui/data-table/data-table';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  imports: [PageHeader, StatCard, DataTable],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private readonly auth = inject(AuthService);

  readonly currentUser = this.auth.currentUser;

  readonly activityColumns: DataTableColumn[] = [
    { key: 'date', label: 'Date' },
    { key: 'activity', label: 'Activity' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly recentActivity = [
    { date: '2026-07-08', activity: 'Time In recorded via biometric', status: 'approved' },
    { date: '2026-07-07', activity: 'Leave application filed', status: 'pending' },
    { date: '2026-07-05', activity: 'Overtime request', status: 'approved' },
    { date: '2026-07-01', activity: 'Payroll released for June 16-30', status: 'released' },
  ];
}
