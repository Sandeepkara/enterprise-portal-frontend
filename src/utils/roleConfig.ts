// ─── Role / Sub-Role definitions ──────────────────────────────────────────────

export type Role =
  | 'EXECUTIVE'
  | 'ADMIN'
  | 'HR'
  | 'EMPLOYEE'
  | 'MANAGER'
  | 'EXTERNAL';

export type SubRole =
  // Executive
  | 'BUSINESS_EXECUTIVE'
  | 'STRATEGY_EXECUTIVE'
  | 'FINANCIAL_EXECUTIVE'
  // Manager
  | 'REPORTING_MANAGER'
  | 'MATRIX_MANAGER'
  // Employee
  | 'INTERNAL_EMPLOYEE'
  | 'CONTRACT_EMPLOYEE'
  // External
  | 'CLIENT_REPRESENTATIVE'
  | 'VENDOR_PARTNER'
  // Admin & HR have no sub-roles
  | 'ADMIN'
  | 'HR';

export interface ModuleConfig {
  key: string;
  label: string;
  path: string;
  icon: string;
  allowedRoles: Role[];
}

export const ALL_ROLES: Role[] = ['EXECUTIVE', 'ADMIN', 'HR', 'EMPLOYEE', 'MANAGER', 'EXTERNAL'];

export const MODULE_CONFIG: ModuleConfig[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'Dashboard',
    allowedRoles: ALL_ROLES,
  },
  {
    key: 'profile',
    label: 'My Profile',
    path: '/profile',
    icon: 'Person',
    allowedRoles: ALL_ROLES,
  },
  {
    key: 'feed',
    label: 'Colleague Feed',
    path: '/feed',
    icon: 'DynamicFeed',
    allowedRoles: ['EXECUTIVE', 'ADMIN', 'HR', 'EMPLOYEE', 'MANAGER'],
  },
  {
    key: 'blog',
    label: 'Blog',
    path: '/blog',
    icon: 'Article',
    allowedRoles: ALL_ROLES,
  },
  {
    key: 'documents',
    label: 'My Documents',
    path: '/documents',
    icon: 'FolderOpen',
    allowedRoles: ['EXECUTIVE', 'ADMIN', 'HR', 'EMPLOYEE', 'MANAGER'],
  },
  {
    key: 'paycheck',
    label: 'Paycheck & Paystub',
    path: '/paycheck',
    icon: 'AccountBalance',
    allowedRoles: ['ADMIN', 'HR', 'EMPLOYEE', 'MANAGER'],
  },
  {
    key: 'hr',
    label: 'HR Portal',
    path: '/hr',
    icon: 'BusinessCenter',
    allowedRoles: ['EXECUTIVE', 'ADMIN', 'HR', 'MANAGER'],
  },
  {
    key: 'timesheet',
    label: 'Timesheet',
    path: '/timesheet',
    icon: 'AccessTime',
    allowedRoles: ['EMPLOYEE', 'MANAGER', 'ADMIN', 'HR'],
  },
  {
    key: 'reports',
    label: 'Employee Reports',
    path: '/reports',
    icon: 'Assessment',
    allowedRoles: ['ADMIN', 'HR', 'MANAGER'],
  },
  {
    key: 'executive-reports',
    label: 'Executive Reports',
    path: '/executive-reports',
    icon: 'BarChart',
    allowedRoles: ['EXECUTIVE', 'ADMIN'],
  },
  {
    key: 'executives',
    label: 'Executive Hub',
    path: '/executives',
    icon: 'Stars',
    allowedRoles: ['EXECUTIVE'],
  },
  {
    key: 'admin-users',
    label: 'User Management',
    path: '/admin/users',
    icon: 'ManageAccounts',
    allowedRoles: ['ADMIN', 'HR', 'EXECUTIVE'],
  },
];

export const ROLE_LABELS: Record<Role, string> = {
  EXECUTIVE: 'Executive',
  ADMIN: 'Administrator',
  HR: 'HR Personnel',
  EMPLOYEE: 'Employee',
  MANAGER: 'Manager',
  EXTERNAL: 'External User',
};

export const ROLE_COLORS: Record<Role, string> = {
  EXECUTIVE: '#7c3aed',
  ADMIN: '#dc2626',
  HR: '#059669',
  EMPLOYEE: '#1a56db',
  MANAGER: '#d97706',
  EXTERNAL: '#0891b2',
};
