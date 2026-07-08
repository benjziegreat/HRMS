import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-transactions',
  imports: [PageHeader, DataTable],
  templateUrl: './transactions.html',
  styleUrl: './transactions.css',
})
export class Transactions {
  readonly columns: DataTableColumn[] = [
    { key: 'transactionDate', label: 'Date' },
    { key: 'transactionType', label: 'Type' },
    { key: 'description', label: 'Description' },
    { key: 'amount', label: 'Amount', align: 'right' },
    { key: 'referenceNo', label: 'Reference No.' },
  ];

  readonly transactions = [
    { transactionDate: '2026-07-01', transactionType: 'Payroll Deposit', description: 'Net pay for Jun 16-30 cutoff', amount: '₱16,430.00', referenceNo: 'PR-2026-0613' },
    { transactionDate: '2026-06-20', transactionType: 'Loan Deduction', description: 'SSS Salary Loan', amount: '-₱1,200.00', referenceNo: 'SSS-LN-0042' },
  ];
}
