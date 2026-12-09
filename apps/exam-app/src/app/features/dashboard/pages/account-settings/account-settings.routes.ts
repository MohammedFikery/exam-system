import type { Routes } from '@angular/router';

import { AccountSettingsLayoutComponent } from './layout/account-settings-layout.component';

export const ACCOUNT_SETTINGS_ROUTES: Routes = [
  {
    path: '',
    component: AccountSettingsLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./pages/profile/profile.component').then((m) => m.ProfileComponent),
      },
      {
        path: 'change-password',
        loadComponent: () =>
          import('./pages/change-password/change-password.component').then((m) => m.ChangePasswordComponent),
      },
    ],
  },
];
