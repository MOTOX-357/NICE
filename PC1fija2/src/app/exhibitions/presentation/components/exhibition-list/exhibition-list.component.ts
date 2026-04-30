import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { ExhibitionService } from '../../../services/exhibition.service';
import { Exhibition } from '../../../../exhibitions/model/exhibition.model';
import { TranslateModule } from '@ngx-translate/core';

/**
 * @summary Main view displaying exhibition cards.
 * @author Diego Alexander Cabrejos Chocce
 */
@Component({
  selector: 'app-exhibition-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, TranslateModule],
  providers: [DatePipe],
  template: `
    <div class="container" role="main">
      <h1>{{ 'EXHIBITIONS.LIST_TITLE' | translate }}</h1>
      <div class="card-grid">
        <mat-card *ngFor="let exhibition of exhibitions" class="exhibition-card">
          <mat-card-header>
            <mat-card-title>{{ exhibition.title }}</mat-card-title>
          </mat-card-header>

          <img mat-card-image [src]="exhibition.imageUrl || 'assets/no-image.png'"
               [alt]="'Image of ' + exhibition.title" aria-label="Exhibition image">

          <mat-card-content>
            <p><strong>Status:</strong> {{ exhibition.status }}</p>
            <p><strong>Gallery:</strong> {{ exhibition.galleryTitle || 'N/A' }}</p>
          </mat-card-content>

          <mat-card-footer class="card-footer">
            <a mat-button color="accent" [href]="exhibition.webUrl" target="_blank" aria-label="View details in new tab">
              View Details
            </a>
            <span class="date-range">
              {{ exhibition.startDate | date:'longDate' }} - {{ exhibition.endDate | date:'longDate' }}
            </span>
          </mat-card-footer>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .card-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; padding: 20px; }
    .card-footer { display: flex; justify-content: space-between; align-items: center; padding: 10px 16px; }
    .date-range { font-size: 0.85em; color: #666; }
  `]
})
export class ExhibitionListComponent implements OnInit {
  exhibitions: Exhibition[] = [];

  constructor(private exhibitionService: ExhibitionService) {}

  ngOnInit(): void {
    this.exhibitionService.getExhibitions().subscribe(data => this.exhibitions = data);
  }
}
