import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Planning } from '../models/planning.model';

@Injectable({ providedIn: 'root' })
export class PlanningService {
  private readonly endpoint = `${environment.apiUrl}/planifications`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Planning[]> {
    return this.http.get<Planning[]>(this.endpoint);
  }

  getById(id: number): Observable<Planning> {
    return this.http.get<Planning>(`${this.endpoint}/${id}`);
  }

  create(payload: Planning): Observable<Planning> {
    return this.http.post<Planning>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<Planning>): Observable<Planning> {
    return this.http.put<Planning>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
