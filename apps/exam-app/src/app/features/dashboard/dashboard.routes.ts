import type { Routes } from '@angular/router';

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
        children: [
          {
            path: '',
            pathMatch: 'full',
            loadComponent: () =>
              import('./pages/diplomas/diplomas.component').then((m) => m.DiplomasComponent),
          },
          {
            path: ':diplomaId/exams/:examId/questions',
            loadComponent: () => import('./pages/quiz/quiz.component').then((m) => m.QuizComponent),
          },
          {
            path: ':diplomaId/exams',
            loadComponent: () => import('./pages/exams/exams.component').then((m) => m.ExamsComponent),
          },
        ],
      },
      {
        path: 'account-settings',
        loadChildren: () =>
          import('./pages/account-settings/account-settings.routes').then((m) => m.ACCOUNT_SETTINGS_ROUTES),
      },
    ],
  },
];
