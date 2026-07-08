import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-undertime',
  imports: [PageHeader, DataTable],
  templateUrl: './undertime.html',
  styleUrl: './undertime.css',
})
export class Undertime {
  readonly columns: DataTableColumn[] = [
    { key: 'utDate', label: 'Date' },
    { key: 'timeStart', label: 'Start' },
    { key: 'timeEnd', label: 'End' },
    { key: 'totalHours', label: 'Hours', align: 'right' },
    { key: 'reason', label: 'Reason' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly undertimeRecords = [
    { utDate: '2026-06-28', timeStart: '03:00 PM', timeEnd: '05:00 PM', totalHours: '2.0', reason: 'Medical appointment', status: 'approved' },
  ];
}
