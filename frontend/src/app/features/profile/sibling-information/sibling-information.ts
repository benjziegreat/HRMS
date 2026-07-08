import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-sibling-information',
  imports: [PageHeader, DataTable],
  templateUrl: './sibling-information.html',
  styleUrl: './sibling-information.css',
})
export class SiblingInformation {
  readonly columns: DataTableColumn[] = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'birthDate', label: 'Birth Date' },
    { key: 'gender', label: 'Gender' },
  ];

  readonly siblings = [
    { fullName: 'Andres Dela Cruz', birthDate: '1988-02-19', gender: 'Male' },
    { fullName: 'Bea Dela Cruz', birthDate: '1992-09-30', gender: 'Female' },
  ];
}
