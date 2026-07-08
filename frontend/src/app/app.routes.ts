import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
  },
  {
    path: '',
    loadComponent: () => import('./core/layout/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      {
        path: 'home',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
      {
        path: 'profile',
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'basic-information' },
          {
            path: 'basic-information',
            loadComponent: () =>
              import('./features/profile/basic-information/basic-information').then((m) => m.BasicInformation),
          },
          {
            path: 'contacts-address',
            loadComponent: () =>
              import('./features/profile/contacts-address/contacts-address').then((m) => m.ContactsAddress),
          },
          {
            path: 'child-information',
            loadComponent: () =>
              import('./features/profile/child-information/child-information').then((m) => m.ChildInformation),
          },
          {
            path: 'parents-information',
            loadComponent: () =>
              import('./features/profile/parents-information/parents-information').then((m) => m.ParentsInformation),
          },
          {
            path: 'sibling-information',
            loadComponent: () =>
              import('./features/profile/sibling-information/sibling-information').then((m) => m.SiblingInformation),
          },
          {
            path: 'my-skills',
            loadComponent: () => import('./features/profile/my-skills/my-skills').then((m) => m.MySkills),
          },
        ],
      },
      {
        path: 'added-profile',
        loadComponent: () => import('./features/added-profile/added-profile').then((m) => m.AddedProfile),
      },
      {
        path: 'employment',
        loadComponent: () => import('./features/employment/employment').then((m) => m.Employment),
      },
      {
        path: 'attendance',
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'biometric-logs' },
          {
            path: 'biometric-logs',
            loadComponent: () =>
              import('./features/attendance/biometric-logs/biometric-logs').then((m) => m.BiometricLogs),
          },
          {
            path: 'daily-time-record',
            loadComponent: () =>
              import('./features/attendance/daily-time-record/daily-time-record').then((m) => m.DailyTimeRecord),
          },
          {
            path: 'time-slip',
            loadComponent: () => import('./features/attendance/time-slip/time-slip').then((m) => m.TimeSlip),
          },
          {
            path: 'work-schedule',
            loadComponent: () =>
              import('./features/attendance/work-schedule/work-schedule').then((m) => m.WorkSchedule),
          },
          {
            path: 'leave-benefits',
            loadComponent: () =>
              import('./features/attendance/leave-benefits/leave-benefits').then((m) => m.LeaveBenefits),
          },
          {
            path: 'official-travel',
            loadComponent: () =>
              import('./features/attendance/official-travel/official-travel').then((m) => m.OfficialTravel),
          },
          {
            path: 'time-correction',
            loadComponent: () =>
              import('./features/attendance/time-correction/time-correction').then((m) => m.TimeCorrection),
          },
          {
            path: 'overtime',
            loadComponent: () => import('./features/attendance/overtime/overtime').then((m) => m.Overtime),
          },
          {
            path: 'undertime',
            loadComponent: () => import('./features/attendance/undertime/undertime').then((m) => m.Undertime),
          },
          {
            path: 'sub-daily-time-record',
            loadComponent: () =>
              import('./features/attendance/sub-daily-time-record/sub-daily-time-record').then(
                (m) => m.SubDailyTimeRecord,
              ),
          },
          {
            path: 'sub-leave-list',
            loadComponent: () =>
              import('./features/attendance/sub-leave-list/sub-leave-list').then((m) => m.SubLeaveList),
          },
          {
            path: 'sub-schedule-list',
            loadComponent: () =>
              import('./features/attendance/sub-schedule-list/sub-schedule-list').then((m) => m.SubScheduleList),
          },
        ],
      },
      {
        path: 'payroll',
        loadComponent: () => import('./features/payroll/payroll').then((m) => m.Payroll),
      },
      {
        path: 'other-tools',
        children: [
          { path: '', pathMatch: 'full', redirectTo: 'payroll-status' },
          {
            path: 'payroll-status',
            loadComponent: () =>
              import('./features/other-tools/payroll-status/payroll-status').then((m) => m.PayrollStatus),
          },
          {
            path: 'transactions',
            loadComponent: () =>
              import('./features/other-tools/transactions/transactions').then((m) => m.Transactions),
          },
        ],
      },
      { path: '**', redirectTo: 'home' },
    ],
  },
  { path: '**', redirectTo: '' },
];
