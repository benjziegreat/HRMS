import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, LoginResponse } from '../models/user.model';

const STORAGE_KEY = 'hrms1_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly userSignal = signal<AuthUser | null>(this.restoreSession());

  readonly currentUser = computed(() => this.userSignal());
  readonly isAuthenticated = computed(() => this.userSignal() !== null);

  constructor(private readonly http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login.php`, { username, password })
      .pipe(
        tap((res) => {
          if (res.success && res.user) {
            this.userSignal.set(res.user);
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(res.user));
          }
        }),
      );
  }

  logout(): void {
    this.userSignal.set(null);
    sessionStorage.removeItem(STORAGE_KEY);
  }

  private restoreSession(): AuthUser | null {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  }
}
