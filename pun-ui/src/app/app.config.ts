import {
    ApplicationConfig,
    importProvidersFrom,
    provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { NAV_ITEMS, NAV_ITEMS_TOKEN } from '@core/navigation/navigation.config';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideRouter(routes),
        { provide: NAV_ITEMS_TOKEN, useValue: NAV_ITEMS },
        importProvidersFrom(NgbModule),
    ],
};
