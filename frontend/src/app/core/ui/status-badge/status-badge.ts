import { Component, computed, input } from '@angular/core';

const COLOR_MAP: Record<string, string> = {
  active: 'bg-green-100 text-green-700',
  approved: 'bg-green-100 text-green-700',
  processed: 'bg-green-100 text-green-700',
  released: 'bg-green-100 text-green-700',
  present: 'bg-green-100 text-green-700',
  pending: 'bg-amber-100 text-amber-700',
  draft: 'bg-amber-100 text-amber-700',
  on_hold: 'bg-amber-100 text-amber-700',
  processing: 'bg-amber-100 text-amber-700',
  rejected: 'bg-red-100 text-red-700',
  cancelled: 'bg-red-100 text-red-700',
  terminated: 'bg-red-100 text-red-700',
  inactive: 'bg-gray-100 text-gray-600',
  resigned: 'bg-gray-100 text-gray-600',
};

@Component({
  selector: 'app-status-badge',
  template: `
    <span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium capitalize" [class]="classes()">
      {{ label() }}
    </span>
  `,
})
export class StatusBadge {
  readonly status = input.required<string>();

  readonly label = computed(() => this.status().replace(/_/g, ' '));
  readonly classes = computed(() => COLOR_MAP[this.status()?.toLowerCase()] ?? 'bg-gray-100 text-gray-600');
}
