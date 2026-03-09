import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Material } from '../models/material.model';

@Injectable({ providedIn: 'root' })
export class MaterialService {
  private readonly endpoint = `${environment.apiUrl}/materiels`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Material[]> {
    return this.http.get<Material[]>(this.endpoint);
  }

  getById(id: number): Observable<Material> {
    return this.http.get<Material>(`${this.endpoint}/${id}`);
  }

  create(payload: Material): Observable<Material> {
    return this.http.post<Material>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<Material>): Observable<Material> {
    return this.http.put<Material>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
