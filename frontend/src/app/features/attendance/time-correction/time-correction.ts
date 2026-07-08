import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-time-correction',
  imports: [PageHeader, DataTable],
  templateUrl: './time-correction.html',
  styleUrl: './time-correction.css',
})
export class TimeCorrection {
  readonly columns: DataTableColumn[] = [
    { key: 'logDate', label: 'Date' },
    { key: 'requestedTimeIn', label: 'Requested Time In' },
    { key: 'requestedTimeOut', label: 'Requested Time Out' },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly corrections = [
    { logDate: '2026-07-06', requestedTimeIn: '08:00 AM', requestedTimeOut: '05:00 PM', reason: 'Forgot to log biometric', status: 'pending' },
  ];
}
