import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/**
 * @summary Footer component with legal notices and developer info.
 * @author Alexander Chocce
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <footer class="app-footer">
      <div class="footer-content">
        <p>Copyright &copy; 2025 SUNEDU. All rights reserved.</p>
        <p>{{ 'DEVELOPED_BY' | translate }} Diego Alexander Cabrejos Chocce - [Tu Código]</p>
        <p>
          <a href="https://enlinea.sunedu.gob.pe/" target="_blank">{{ 'PORTAL' | translate }}</a>
        </p>
        <p class="legal-notice">{{ 'LEGAL' | translate }}</p>
      </div>
    </footer>
  `,
  styles: `
    .app-footer { background-color: #f5f5f5; padding: 20px 0; text-align: center; border-top: 1px solid #ddd; margin-top: 20px; }
    .footer-content p { margin: 5px 0; font-size: 0.9rem; color: #666; }
    .legal-notice { font-size: 0.75rem !important; font-style: italic; max-width: 800px; margin: 10px auto !important; }
    a { color: #3f51b5; text-decoration: none; font-weight: bold; }
  `
})
export class FooterComponent {}
