import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-sub-schedule-list',
  imports: [PageHeader, DataTable],
  templateUrl: './sub-schedule-list.html',
  styleUrl: './sub-schedule-list.css',
})
export class SubScheduleList {
  readonly columns: DataTableColumn[] = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'scheduleName', label: 'Schedule' },
    { key: 'daysOfWeek', label: 'Days' },
    { key: 'timeIn', label: 'Time In' },
    { key: 'timeOut', label: 'Time Out' },
  ];

  readonly schedules = [
    { employeeName: 'Jane Doe', scheduleName: 'Regular Shift', daysOfWeek: 'Mon - Fri', timeIn: '08:00 AM', timeOut: '05:00 PM' },
    { employeeName: 'Mark Santos', scheduleName: 'Regular Shift', daysOfWeek: 'Mon - Fri', timeIn: '08:00 AM', timeOut: '05:00 PM' },
  ];
}
