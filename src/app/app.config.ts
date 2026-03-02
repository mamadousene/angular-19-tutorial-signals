import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    //Configuration (Le Déclencheur)

    //Pour que cela fonctionne, tu dois activer l'option dans ton fichier de configuration de l'application.
    provideRouter(routes, withComponentInputBinding()),
  ],
};
