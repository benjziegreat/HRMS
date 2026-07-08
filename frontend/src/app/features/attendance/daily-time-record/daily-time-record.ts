import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-daily-time-record',
  imports: [PageHeader, DataTable],
  templateUrl: './daily-time-record.html',
  styleUrl: './daily-time-record.css',
})
export class DailyTimeRecord {
  readonly columns: DataTableColumn[] = [
    { key: 'logDate', label: 'Date' },
    { key: 'timeIn', label: 'Time In' },
    { key: 'breakOut', label: 'Break Out' },
    { key: 'breakIn', label: 'Break In' },
    { key: 'timeOut', label: 'Time Out' },
    { key: 'totalHours', label: 'Total Hours', align: 'right' },
  ];

  readonly records = [
    { logDate: '2026-07-08', timeIn: '08:01 AM', breakOut: '12:00 PM', breakIn: '01:00 PM', timeOut: '05:03 PM', totalHours: '8.03' },
    { logDate: '2026-07-07', timeIn: '07:58 AM', breakOut: '12:00 PM', breakIn: '12:59 PM', timeOut: '05:00 PM', totalHours: '8.02' },
    { logDate: '2026-07-06', timeIn: '08:05 AM', breakOut: '12:00 PM', breakIn: '01:00 PM', timeOut: '05:00 PM', totalHours: '7.92' },
  ];
}
