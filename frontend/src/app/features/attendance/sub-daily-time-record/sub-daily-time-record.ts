import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-sub-daily-time-record',
  imports: [PageHeader, DataTable],
  templateUrl: './sub-daily-time-record.html',
  styleUrl: './sub-daily-time-record.css',
})
export class SubDailyTimeRecord {
  readonly columns: DataTableColumn[] = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'logDate', label: 'Date' },
    { key: 'timeIn', label: 'Time In' },
    { key: 'timeOut', label: 'Time Out' },
    { key: 'totalHours', label: 'Total Hours', align: 'right' },
  ];

  readonly records = [
    { employeeName: 'Jane Doe', logDate: '2026-07-08', timeIn: '08:02 AM', timeOut: '05:01 PM', totalHours: '7.98' },
    { employeeName: 'Mark Santos', logDate: '2026-07-08', timeIn: '07:55 AM', timeOut: '05:00 PM', totalHours: '8.08' },
  ];
}
