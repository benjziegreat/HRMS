import { Component } from '@angular/core';
import { PageHeader } from '../../core/ui/page-header/page-header';
import { StatusBadge } from '../../core/ui/status-badge/status-badge';

@Component({
  selector: 'app-employment',
  imports: [PageHeader, StatusBadge],
  templateUrl: './employment.html',
  styleUrl: './employment.css',
})
export class Employment {
  readonly employment = {
    employmentType: 'Regular',
    dateHired: '2020-06-01',
    regularizationDate: '2020-12-01',
    employmentStatus: 'active',
    division: 'Information Technology',
    unit: 'Application Development',
    position: 'Software Developer',
    salaryGrade: 'SG-15',
    basicSalary: '₱35,000.00',
    immediateSupervisor: 'Juan Dela Cruz',
  };
}
