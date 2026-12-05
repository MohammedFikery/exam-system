import type { Routes } from '@angular/router';

import { AuthLayoutComponent } from './layout/auth-layout/auth-layout.component';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login',
      },
      {
        path: 'login',
        loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
      },
      {
        path: 'register',
        loadComponent: () => import('./pages/register/register.component').then((m) => m.RegisterComponent),
      },
      {
        path: 'personal-details',
        loadComponent: () => import('./pages/personal-details/personal-details.component').then((m) => m.PersonalDetailsComponent),
      },
      {
        path: 'forgot-password',
        loadComponent: () => import('./pages/forgot-password/forgot-password.component').then((m) => m.ForgotPasswordComponent),
      },
      {
        path: 'verify-otp',
        loadComponent: () => import('./pages/verify-otp/verify-otp.component').then((m) => m.VerifyOtpComponent),
      },
      {
        path: 'reset-password',
        loadComponent: () => import('./pages/reset-password/reset-password.component').then((m) => m.ResetPasswordComponent),
      },
      {
        path: 'create-password',
        loadComponent: () => import('./pages/create-password/create-password.component').then((m) => m.CreatePasswordComponent),
      },
      {
        path: 'password-reset-sent',
        loadComponent: () => import('./pages/password-reset-sent/password-reset-sent.component').then((m) => m.PasswordResetSentComponent),
      },
    ],
  },
];
