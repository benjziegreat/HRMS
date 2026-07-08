import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-overtime',
  imports: [PageHeader, DataTable],
  templateUrl: './overtime.html',
  styleUrl: './overtime.css',
})
export class Overtime {
  readonly columns: DataTableColumn[] = [
    { key: 'otDate', label: 'Date' },
    { key: 'timeStart', label: 'Start' },
    { key: 'timeEnd', label: 'End' },
    { key: 'totalHours', label: 'Hours', align: 'right' },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly overtimeRecords = [
    { otDate: '2026-07-05', timeStart: '05:00 PM', timeEnd: '08:00 PM', totalHours: '3.0', reason: 'Month-end closing', status: 'approved' },
  ];
}
