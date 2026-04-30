import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

// Las importaciones mágicas de tu imagen
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

/**
 * @summary Global application configuration (Modern Standalone Approach).
 * @author Alexander Chocce
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // 1. Detección de cambios (Vital para evitar pantalla blanca inicial)
    provideZoneChangeDetection({ eventCoalescing: true }),

    // 2. Rutas y Animaciones
    provideRouter(routes),
    provideAnimationsAsync(),

    // 3. Proveedor HTTP nativo y moderno (Arregla el error NG0201)
    provideHttpClient(),

    // 4. Tu configuración i18n impecable
    provideTranslateService({
      loader: provideTranslateHttpLoader({ prefix: './i18n/', suffix: '.json' }),
      fallbackLang: 'en'
    })
  ]
};
