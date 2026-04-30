import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// ¡AQUÍ IMPORTAMOS CON EL NOMBRE CORTO!
import { App } from './app/app';

/**
 * @summary Main entry point of the application.
 * @author Alexander Chocce
 */
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
