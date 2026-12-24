import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { provideRouter, withComponentInputBinding  } from '@angular/router';
import { routes } from './app.routes';

registerLocaleData(localeFr);              // charge les données françaises

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LOCALE_ID, useValue: 'fr' }, // français par défaut
    provideRouter(routes, withComponentInputBinding()),
  ],
};