import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MENU_ITEMS } from '../../data/menu.data';
import { MenuItem } from '../../models/menu-item.model';
import { AuthService } from '../../services/auth.service';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Icon],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly menuItems: MenuItem[] = MENU_ITEMS;
  readonly sidebarOpen = signal(true);
  readonly expandedGroup = signal<string | null>(null);
  readonly currentUser = this.auth.currentUser;

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  toggleGroup(label: string): void {
    this.expandedGroup.update((current) => (current === label ? null : label));
  }

  isGroupExpanded(label: string): boolean {
    return this.expandedGroup() === label;
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
