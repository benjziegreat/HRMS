import { MenuItem } from '../models/menu-item.model';

export const MENU_ITEMS: MenuItem[] = [
  { label: 'Home', icon: 'home', route: '/home' },
  {
    label: 'Basic Profile',
    icon: 'user',
    children: [
      { label: 'Basic Information', route: '/profile/basic-information' },
      { label: 'Contacts and Address', route: '/profile/contacts-address' },
      { label: 'Child Information', route: '/profile/child-information' },
      { label: 'Parents Information', route: '/profile/parents-information' },
      { label: 'Sibling Information', route: '/profile/sibling-information' },
      { label: 'My Skills', route: '/profile/my-skills' },
    ],
  },
  { label: 'Added Profile', icon: 'id-card', route: '/added-profile' },
  { label: 'Employment', icon: 'briefcase', route: '/employment' },
  {
    label: 'Attendance',
    icon: 'clock',
    children: [
      { label: 'Biometric Logs', route: '/attendance/biometric-logs' },
      { label: 'Daily Time Record', route: '/attendance/daily-time-record' },
      { label: 'Time Slip', route: '/attendance/time-slip' },
      { label: 'Work Schedule', route: '/attendance/work-schedule' },
      { label: 'Leave Benefits', route: '/attendance/leave-benefits' },
      { label: 'Official Travel', route: '/attendance/official-travel' },
      { label: 'Time Correction', route: '/attendance/time-correction' },
      { label: 'Overtime', route: '/attendance/overtime' },
      { label: 'Undertime', route: '/attendance/undertime' },
      { label: 'Sub. Daily Time Record', route: '/attendance/sub-daily-time-record' },
      { label: 'Sub. Leave List', route: '/attendance/sub-leave-list' },
      { label: 'Sub. Schedule List', route: '/attendance/sub-schedule-list' },
    ],
  },
  { label: 'Payroll', icon: 'wallet', route: '/payroll' },
  {
    label: 'Other Tools',
    icon: 'tool',
    children: [
      { label: 'Payroll Status', route: '/other-tools/payroll-status' },
      { label: 'Transactions', route: '/other-tools/transactions' },
    ],
  },
];
