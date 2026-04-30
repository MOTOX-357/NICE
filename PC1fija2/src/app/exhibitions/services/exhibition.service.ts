import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Exhibition, ExhibitionResponse, ExhibitionAssembler } from '../model/exhibition.model';

/**
 * @summary Service to fetch exhibition data from Art Institute of Chicago API.
 * @author Diego Alexander Cabrejos Chocce
 */
@Injectable({ providedIn: 'root' })
export class ExhibitionService {
  // Nota: El PDF dice $s=id$, pero en la sintaxis real del API es fields=id
  private apiUrl = 'https://api.artic.edu/api/v1/exhibitions?fields=id,title,status,web_url,image_url,gallery_title,aic_start_at,aic_end_at&limit=25';

  constructor(private http: HttpClient) {}

  getExhibitions(): Observable<Exhibition[]> {
    return this.http.get<ExhibitionResponse>(this.apiUrl).pipe(
      map(response => response.data.map(item => ExhibitionAssembler.toResource(item)))
    );
  }
}
