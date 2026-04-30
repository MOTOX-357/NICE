import { Injectable, signal } from '@angular/core';
import { University } from '../../domain/model/university.entity';

/**
 * @summary Store service for managing state with Angular Signals.
 * @author Alexander Chocce
 */
@Injectable({ providedIn: 'root' })
export class UniversityStoreService {
  // El signal es privado para proteger el estado (Encapsulación) [cite: 45]
  private _universities = signal<University[]>([]);

  // Exponemos el signal como solo lectura
  public universities = this._universities.asReadonly();

  setUniversities(data: University[]) {
    this._universities.set(data);
  }
}
