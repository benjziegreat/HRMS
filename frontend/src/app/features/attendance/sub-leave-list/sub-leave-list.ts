import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-sub-leave-list',
  imports: [PageHeader, DataTable],
  templateUrl: './sub-leave-list.html',
  styleUrl: './sub-leave-list.css',
})
export class SubLeaveList {
  readonly columns: DataTableColumn[] = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'leaveType', label: 'Leave Type' },
    { key: 'dateFrom', label: 'From' },
    { key: 'dateTo', label: 'To' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly leaves = [
    { employeeName: 'Jane Doe', leaveType: 'Sick Leave', dateFrom: '2026-07-10', dateTo: '2026-07-10', status: 'pending' },
    { employeeName: 'Mark Santos', leaveType: 'Vacation Leave', dateFrom: '2026-07-20', dateTo: '2026-07-22', status: 'approved' },
  ];
}
