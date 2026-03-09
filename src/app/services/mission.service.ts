import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Mission } from '../models/mission.model';

@Injectable({ providedIn: 'root' })
export class MissionService {
  private readonly endpoint = `${environment.apiUrl}/missions`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Mission[]> {
    return this.http.get<Mission[]>(this.endpoint);
  }

  getById(id: number): Observable<Mission> {
    return this.http.get<Mission>(`${this.endpoint}/${id}`);
  }

  create(payload: Mission): Observable<Mission> {
    return this.http.post<Mission>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<Mission>): Observable<Mission> {
    return this.http.put<Mission>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
