import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class VehicleService {
  private readonly endpoint = `${environment.apiUrl}/vehicules`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Vehicle[]> {
    return this.http.get<Vehicle[]>(this.endpoint);
  }

  getById(id: number): Observable<Vehicle> {
    return this.http.get<Vehicle>(`${this.endpoint}/${id}`);
  }

  create(payload: Vehicle): Observable<Vehicle> {
    return this.http.post<Vehicle>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<Vehicle>): Observable<Vehicle> {
    return this.http.put<Vehicle>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
