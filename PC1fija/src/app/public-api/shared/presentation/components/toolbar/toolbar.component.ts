import { Component, inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { TranslateService } from '@ngx-translate/core';

/**
 * @summary Toolbar component for navigation and language selection.
 * @description Displays the SUNEDU logo, title, and language toggle buttons.
 * @author Alexander Chocce
 */
@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule],
  template: `
    <mat-toolbar color="primary">
      <img src="https://logo.dev/sunedu.gob.pe?format=jpg&size=100" alt="SUNEDU Logo" class="logo">
      <span>SUNEDU</span>

      <span class="spacer"></span>

      <button mat-button (click)="switchLanguage('en')">EN</button>
      <span>|</span>
      <button mat-button (click)="switchLanguage('es')">ES</button>
    </mat-toolbar>
  `,
  styles: `
    .logo { height: 40px; margin-right: 15px; border-radius: 4px; }
    .spacer { flex: 1 1 auto; }
  `
})
export class ToolbarComponent {
  private translate = inject(TranslateService);

  /**
   * @summary Switches the application language.
   * @param lang The language code ('en' or 'es').
   */
  switchLanguage(lang: string) {
    this.translate.use(lang);
  }
}
