import { Component, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { PageHeader } from '../../../core/ui/page-header/page-header';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';

interface EmployeeProfile {
  employeeNo: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  suffix: string | null;
  birthDate: string | null;
  birthPlace: string | null;
  gender: string | null;
  civilStatus: string | null;
  citizenship: string | null;
  religion: string | null;
  department: string | null;
  position: string | null;
}

@Component({
  selector: 'app-basic-information',
  imports: [PageHeader, FormsModule],
  templateUrl: './basic-information.html',
  styleUrl: './basic-information.css',
})
export class BasicInformation implements OnInit {
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly saved = signal(false);
  readonly profile = signal<EmployeeProfile | null>(null);

  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService,
  ) {}

  ngOnInit(): void {
    const employeeId = this.auth.currentUser()?.employeeId;
    if (!employeeId) {
      this.loading.set(false);
      return;
    }

    this.http.get<EmployeeProfile>(`${environment.apiUrl}/profile/basic-information.php?employee_id=${employeeId}`).subscribe({
      next: (data) => {
        this.profile.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  save(): void {
    const employeeId = this.auth.currentUser()?.employeeId;
    const profile = this.profile();
    if (!employeeId || !profile) return;

    this.saving.set(true);
    this.saved.set(false);
    this.http
      .put(`${environment.apiUrl}/profile/basic-information.php?employee_id=${employeeId}`, profile)
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.saved.set(true);
        },
        error: () => this.saving.set(false),
      });
  }
}
