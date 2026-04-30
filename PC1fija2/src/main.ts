import 'zone.js'; //
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

/**
 * @summary Main entry point.
 * @author Diego Alexander Cabrejos Chocce
 */
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
