import { Component } from '@angular/core';
import { PageHeader } from '../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../core/ui/data-table/data-table';

@Component({
  selector: 'app-payroll',
  imports: [PageHeader, DataTable],
  templateUrl: './payroll.html',
  styleUrl: './payroll.css',
})
export class Payroll {
  readonly columns: DataTableColumn[] = [
    { key: 'periodName', label: 'Pay Period' },
    { key: 'basicPay', label: 'Basic Pay', align: 'right' },
    { key: 'overtimePay', label: 'Overtime', align: 'right' },
    { key: 'deductions', label: 'Deductions', align: 'right' },
    { key: 'netPay', label: 'Net Pay', align: 'right' },
    { key: 'status', label: 'Status', isStatus: true },
  ];

  readonly payslips = [
    { periodName: 'Jun 16 - 30, 2026', basicPay: '₱17,500.00', overtimePay: '₱1,080.00', deductions: '₱2,150.00', netPay: '₱16,430.00', status: 'released' },
    { periodName: 'Jul 1 - 15, 2026', basicPay: '₱17,500.00', overtimePay: '₱0.00', deductions: '₱2,150.00', netPay: '₱15,350.00', status: 'processing' },
  ];
}
