import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Feature Components
import { ToolbarComponent } from './public-api/shared/presentation/components/toolbar/toolbar.component';
import { FooterComponent } from './public-api/shared/presentation/components/footer/footer.component';
import { UniversityListComponent } from './public-api/universities/presentation/components/university-list/university-list.component';

/**
 * @summary Root component of the application.
 * @author Alexander Chocce
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ToolbarComponent, FooterComponent, UniversityListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// ¡AQUÍ ESTÁ EL CAMBIO!
export class App {
  title = 'pc17349[TuCodigo]';
}
