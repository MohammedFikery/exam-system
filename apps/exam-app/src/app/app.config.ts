import { provideTranslateService } from '@ngx-translate/core';
import { DisplayPreferencesService } from '@core/i18n/display-preferences.service';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  type ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';

import { provideToastr } from 'ngx-toastr';

import { authInterceptor } from '@core/interceptors/auth.interceptor';
import { errorInterceptor } from '@core/interceptors/error.interceptor';
import { loadingInterceptor } from '@core/interceptors/loading.interceptor';

import { appRoutes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideTranslateService(),
    provideAppInitializer(() => {
      inject(DisplayPreferencesService);
    }),
    provideBrowserGlobalErrorListeners(),

    provideRouter(appRoutes),

    provideHttpClient(withInterceptors([authInterceptor, loadingInterceptor, errorInterceptor])),

    provideNoopAnimations(),

    provideToastr({
      positionClass: 'toast-top-right',
      timeOut: 5000,
      closeButton: true,
      progressBar: true,
      preventDuplicates: true,
    }),
  ],
};
