import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  readonly username = signal('admin');
  readonly password = signal('password');
  readonly loading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  submit(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.auth.login(this.username(), this.password()).subscribe({
      next: (res) => {
        this.loading.set(false);
        if (res.success) {
          this.router.navigateByUrl('/home');
        } else {
          this.errorMessage.set(res.message ?? 'Invalid username or password.');
        }
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set('Unable to reach the server. Please try again.');
      },
    });
  }
}
