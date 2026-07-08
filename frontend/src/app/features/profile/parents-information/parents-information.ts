import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-parents-information',
  imports: [PageHeader, DataTable],
  templateUrl: './parents-information.html',
  styleUrl: './parents-information.css',
})
export class ParentsInformation {
  readonly columns: DataTableColumn[] = [
    { key: 'parentType', label: 'Relation' },
    { key: 'fullName', label: 'Full Name' },
    { key: 'occupation', label: 'Occupation' },
    { key: 'contactNo', label: 'Contact No.' },
  ];

  readonly parents = [
    { parentType: 'Father', fullName: 'Ricardo Dela Cruz', occupation: 'Retired', contactNo: '0918-222-3333' },
    { parentType: 'Mother', fullName: 'Corazon Dela Cruz', occupation: 'Teacher', contactNo: '0918-444-5555' },
  ];
}
