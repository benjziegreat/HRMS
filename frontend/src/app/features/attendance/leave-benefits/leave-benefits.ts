import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-leave-benefits',
  imports: [PageHeader, DataTable],
  templateUrl: './leave-benefits.html',
  styleUrl: './leave-benefits.css',
})
export class LeaveBenefits {
  readonly columns: DataTableColumn[] = [
    { key: 'leaveType', label: 'Leave Type' },
    { key: 'creditsEarned', label: 'Earned', align: 'right' },
    { key: 'creditsUsed', label: 'Used', align: 'right' },
    { key: 'creditsBalance', label: 'Balance', align: 'right' },
    { key: 'asOfDate', label: 'As of' },
  ];

  readonly benefits = [
    { leaveType: 'Vacation Leave', creditsEarned: '15.0', creditsUsed: '5.0', creditsBalance: '10.0', asOfDate: '2026-07-01' },
    { leaveType: 'Sick Leave', creditsEarned: '15.0', creditsUsed: '2.5', creditsBalance: '12.5', asOfDate: '2026-07-01' },
  ];
}
