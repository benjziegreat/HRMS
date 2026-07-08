import { Component, input } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-stat-card',
  imports: [Icon],
  template: `
    <div class="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg" [class]="iconBg()">
        <app-icon [name]="icon()" [size]="22" />
      </div>
      <div>
        <p class="text-2xl font-semibold text-gray-800">{{ value() }}</p>
        <p class="text-sm text-gray-500">{{ label() }}</p>
      </div>
    </div>
  `,
})
export class StatCard {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
  readonly icon = input<string>('home');
  readonly iconBg = input<string>('bg-brand-100 text-brand-700');
}
