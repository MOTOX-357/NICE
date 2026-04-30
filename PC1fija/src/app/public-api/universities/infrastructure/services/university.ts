import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { University } from '../../domain/model/university.entity';
import { UniversityResource } from '../model/university-resource';
import { UniversityAssembler } from '../helpers/university.assembler';

@Injectable({ providedIn: 'root' })
export class UniversityService {
  private http = inject(HttpClient);
  private baseUrl = 'http://universities.hipolabs.com/search?country=Peru';

  getUniversities(): Observable<University[]> {
    return this.http.get<UniversityResource[]>(this.baseUrl).pipe(
      map((resources) => resources.map(res => UniversityAssembler.toEntityFromResource(res)))
    );
  }
}
