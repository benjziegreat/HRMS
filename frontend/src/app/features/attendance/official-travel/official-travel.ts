import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-official-travel',
  imports: [PageHeader, DataTable],
  templateUrl: './official-travel.html',
  styleUrl: './official-travel.css',
})
export class OfficialTravel {
  readonly columns: DataTableColumn[] = [
    { key: 'dateFrom', label: 'From' },
    { key: 'dateTo', label: 'To' },
    { key: 'destination', label: 'Destination' },
    { key: 'purpose', label: 'Purpose' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly travels = [
    { dateFrom: '2026-06-10', dateTo: '2026-06-12', destination: 'Cebu Branch Office', purpose: 'Regional audit', status: 'approved' },
    { dateFrom: '2026-07-15', dateTo: '2026-07-15', destination: 'Client site - Makati', purpose: 'System deployment', status: 'pending' },
  ];
}
