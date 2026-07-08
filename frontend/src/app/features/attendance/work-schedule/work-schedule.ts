import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-work-schedule',
  imports: [PageHeader, DataTable],
  templateUrl: './work-schedule.html',
  styleUrl: './work-schedule.css',
})
export class WorkSchedule {
  readonly columns: DataTableColumn[] = [
    { key: 'scheduleName', label: 'Schedule' },
    { key: 'daysOfWeek', label: 'Days' },
    { key: 'timeIn', label: 'Time In' },
    { key: 'timeOut', label: 'Time Out' },
    { key: 'effectiveDate', label: 'Effective Date' },
  ];

  readonly schedules = [
    { scheduleName: 'Regular Shift', daysOfWeek: 'Mon - Fri', timeIn: '08:00 AM', timeOut: '05:00 PM', effectiveDate: '2025-01-01' },
  ];
}
