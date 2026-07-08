import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-child-information',
  imports: [PageHeader, DataTable],
  templateUrl: './child-information.html',
  styleUrl: './child-information.css',
})
export class ChildInformation {
  readonly columns: DataTableColumn[] = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'birthDate', label: 'Birth Date' },
    { key: 'gender', label: 'Gender' },
  ];

  readonly children = [
    { fullName: 'Miguel Dela Cruz', birthDate: '2015-03-10', gender: 'Male' },
    { fullName: 'Sofia Dela Cruz', birthDate: '2018-11-02', gender: 'Female' },
  ];
}
