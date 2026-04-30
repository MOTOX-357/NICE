import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ToolbarComponent } from './public-api/shared/components/toolbar/toolbar.component';
import { FooterComponent } from './public-api/shared/components/footer/footer.component';
import { ExhibitionListComponent } from './exhibitions/presentation/components/exhibition-list/exhibition-list.component';

/**
 * @summary Root component of the application.
 * @author Diego Alexander Cabrejos Chocce
 */
@Component({
  selector: 'app-root',
  standalone: true,
  //
  imports: [
    ToolbarComponent,
    FooterComponent,
    ExhibitionListComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'pc14304u2022XXXXX';
}
