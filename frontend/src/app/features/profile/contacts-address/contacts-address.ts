import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-contacts-address',
  imports: [PageHeader, DataTable],
  templateUrl: './contacts-address.html',
  styleUrl: './contacts-address.css',
})
export class ContactsAddress {
  readonly contactColumns: DataTableColumn[] = [
    { key: 'contactType', label: 'Type' },
    { key: 'contactValue', label: 'Value' },
    { key: 'remarks', label: 'Remarks' },
  ];

  readonly contacts = [
    { contactType: 'Mobile', contactValue: '0917-123-4567', remarks: 'Primary' },
    { contactType: 'Email', contactValue: 'employee@company.com', remarks: 'Work email' },
    { contactType: 'Emergency', contactValue: 'Maria Dela Cruz — 0917-987-6543', remarks: 'Spouse' },
  ];

  readonly addressColumns: DataTableColumn[] = [
    { key: 'addressType', label: 'Type' },
    { key: 'addressLine', label: 'Address' },
    { key: 'cityMunicipality', label: 'City / Municipality' },
    { key: 'province', label: 'Province' },
    { key: 'zipCode', label: 'ZIP' },
  ];

  readonly addresses = [
    {
      addressType: 'Present',
      addressLine: '123 Mabini St.',
      cityMunicipality: 'Quezon City',
      province: 'Metro Manila',
      zipCode: '1100',
    },
    {
      addressType: 'Provincial',
      addressLine: 'Purok 4, Barangay San Isidro',
      cityMunicipality: 'Batangas City',
      province: 'Batangas',
      zipCode: '4200',
    },
  ];
}
