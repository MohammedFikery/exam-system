import { Routes } from '@angular/router';

import { DashboardLayoutComponent } from './layout/dashboard-layout/dashboard-layout.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    component: DashboardLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'diplomas',
      },
      {
        path: 'diplomas',
        children: [],
      },
      {
        path: 'account-settings',
        children: [],
      },
    ],
  },
];
