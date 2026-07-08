import { Component, input } from '@angular/core';
import { StatusBadge } from '../status-badge/status-badge';

export interface DataTableColumn {
  key: string;
  label: string;
  align?: 'left' | 'right' | 'center';
  isStatus?: boolean;
}

@Component({
  selector: 'app-data-table',
  imports: [StatusBadge],
  template: `
    <div class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-gray-200 bg-gray-50">
              @for (col of columns(); track col.key) {
                <th
                  class="px-4 py-3 font-medium text-gray-500 whitespace-nowrap"
                  [class.text-right]="col.align === 'right'"
                  [class.text-center]="col.align === 'center'"
                  [class.text-left]="!col.align || col.align === 'left'"
                >
                  {{ col.label }}
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of rows(); track $index) {
              <tr class="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                @for (col of columns(); track col.key) {
                  <td
                    class="px-4 py-3 text-gray-700 whitespace-nowrap"
                    [class.text-right]="col.align === 'right'"
                    [class.text-center]="col.align === 'center'"
                  >
                    @if (col.isStatus) {
                      <app-status-badge [status]="$any(row[col.key])" />
                    } @else {
                      {{ row[col.key] }}
                    }
                  </td>
                }
              </tr>
            } @empty {
              <tr>
                <td [attr.colspan]="columns().length" class="px-4 py-10 text-center text-gray-400">
                  {{ emptyMessage() }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class DataTable {
  readonly columns = input.required<DataTableColumn[]>();
  readonly rows = input.required<Record<string, unknown>[]>();
  readonly emptyMessage = input<string>('No records found.');
}
