import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-biometric-logs',
  imports: [PageHeader, DataTable],
  templateUrl: './biometric-logs.html',
  styleUrl: './biometric-logs.css',
})
export class BiometricLogs {
  readonly columns: DataTableColumn[] = [
    { key: 'logDatetime', label: 'Date & Time' },
    { key: 'logType', label: 'Log Type' },
    { key: 'deviceId', label: 'Device' },
  ];

  readonly logs = [
    { logDatetime: '2026-07-08 08:01 AM', logType: 'Time In', deviceId: 'Main Gate - BIO01' },
    { logDatetime: '2026-07-08 12:00 PM', logType: 'Break Out', deviceId: 'Main Gate - BIO01' },
    { logDatetime: '2026-07-08 01:00 PM', logType: 'Break In', deviceId: 'Main Gate - BIO01' },
    { logDatetime: '2026-07-08 05:03 PM', logType: 'Time Out', deviceId: 'Main Gate - BIO01' },
  ];
}
