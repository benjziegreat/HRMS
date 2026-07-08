import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-payroll-status',
  imports: [PageHeader, DataTable],
  templateUrl: './payroll-status.html',
  styleUrl: './payroll-status.css',
})
export class PayrollStatus {
  readonly columns: DataTableColumn[] = [
    { key: 'periodName', label: 'Pay Period' },
    { key: 'status', label: 'Status', isStatus: true },
    { key: 'remarks', label: 'Remarks' },
    { key: 'updatedAt', label: 'Last Updated' },
  ];

  readonly statuses = [
    { periodName: 'Jun 16 - 30, 2026', status: 'released', remarks: 'Deposited to payroll account', updatedAt: '2026-07-01 09:00 AM' },
    { periodName: 'Jul 1 - 15, 2026', status: 'processing', remarks: 'Awaiting finance approval', updatedAt: '2026-07-08 07:30 AM' },
  ];
}
