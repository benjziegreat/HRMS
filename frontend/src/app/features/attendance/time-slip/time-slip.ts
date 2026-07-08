import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-time-slip',
  imports: [PageHeader, DataTable],
  templateUrl: './time-slip.html',
  styleUrl: './time-slip.css',
})
export class TimeSlip {
  readonly columns: DataTableColumn[] = [
    { key: 'slipDate', label: 'Date' },
    { key: 'timeIn', label: 'Time In' },
    { key: 'timeOut', label: 'Time Out' },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly slips = [
    { slipDate: '2026-07-03', timeIn: '09:15 AM', timeOut: '05:00 PM', reason: 'Biometric device offline', status: 'approved' },
    { slipDate: '2026-06-25', timeIn: '08:00 AM', timeOut: '04:30 PM', reason: 'Field work', status: 'pending' },
  ];
}
