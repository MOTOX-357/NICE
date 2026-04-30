import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

/**
 * @summary Footer component with copyright and developer information.
 * @author Diego Alexander Cabrejos Chocce
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <footer class="app-footer" role="contentinfo" aria-label="Application Footer">
      <p>Copyright © 2025 Art Institute of Chicago. All rights reserved.</p>
      <p>Developed by Diego Alexander Cabrejos Chocce - [Tu Código de Estudiante]</p>
    </footer>
  `,
  styles: [`.app-footer { text-align: center; padding: 20px; background: #f5f5f5; border-top: 1px solid #ddd; }`]
})
export class FooterComponent {}
