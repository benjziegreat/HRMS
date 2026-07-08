import { Component } from '@angular/core';
import { PageHeader } from '../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../core/ui/data-table/data-table';

@Component({
  selector: 'app-added-profile',
  imports: [PageHeader, DataTable],
  templateUrl: './added-profile.html',
  styleUrl: './added-profile.css',
})
export class AddedProfile {
  readonly columns: DataTableColumn[] = [
    { key: 'itemType', label: 'Item Type' },
    { key: 'itemDescription', label: 'Description' },
    { key: 'dateAdded', label: 'Date Added' },
  ];

  readonly items = [
    { itemType: 'Government ID', itemDescription: 'SSS ID scanned copy', dateAdded: '2025-01-15' },
    { itemType: 'Certification', itemDescription: 'TESDA NC II - Bookkeeping', dateAdded: '2024-11-03' },
    { itemType: 'Training', itemDescription: 'Workplace Safety Orientation', dateAdded: '2026-02-20' },
  ];
}
