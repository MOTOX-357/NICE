import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

/**
 * @summary Toolbar component with i18n language toggle.
 * @author Diego Alexander Cabrejos Chocce
 */
@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonToggleModule, TranslateModule],
  template: `
    <mat-toolbar color="primary" role="banner" aria-label="Application Toolbar">
      <div class="toolbar-left">
        <img src="assets/logo.png" alt="Art Institute of Chicago Logo" style="height: 40px; margin-right: 10px;">
        <span>{{ 'TOOLBAR.TITLE' | translate }}</span>
      </div>
      <span class="spacer"></span>
      <div class="toolbar-right">
        <mat-button-toggle-group #group="matButtonToggleGroup" value="en" (change)="switchLanguage(group.value)" aria-label="Language Selector">
          <mat-button-toggle value="en">EN</mat-button-toggle>
          <mat-button-toggle value="es">ES</mat-button-toggle>
        </mat-button-toggle-group>
      </div>
    </mat-toolbar>
  `,
  styles: [`.spacer { flex: 1 1 auto; } .toolbar-left { display: flex; align-items: center; }`]
})
export class ToolbarComponent {
  constructor(private translate: TranslateService) {}

  switchLanguage(lang: string) {
    this.translate.use(lang);
  }
}
