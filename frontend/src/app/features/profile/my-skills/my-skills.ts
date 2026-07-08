import { Component } from '@angular/core';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { DataTable, DataTableColumn } from '../../../core/ui/data-table/data-table';

@Component({
  selector: 'app-my-skills',
  imports: [PageHeader, DataTable],
  templateUrl: './my-skills.html',
  styleUrl: './my-skills.css',
})
export class MySkills {
  readonly columns: DataTableColumn[] = [
    { key: 'skillName', label: 'Skill' },
    { key: 'proficiencyLevel', label: 'Proficiency', isStatus: true },
    { key: 'remarks', label: 'Remarks' },
  ];

  readonly skills = [
    { skillName: 'Microsoft Excel', proficiencyLevel: 'advanced', remarks: 'Payroll computation' },
    { skillName: 'Public Speaking', proficiencyLevel: 'intermediate', remarks: 'Team huddles' },
    { skillName: 'Angular', proficiencyLevel: 'expert', remarks: 'Internal tools' },
  ];
}
