import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { Role } from '../models/role.model';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly endpoint = `${environment.apiUrl}/roles`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Role[]> {
    return this.http.get<Role[]>(this.endpoint);
  }

  getById(id: number): Observable<Role> {
    return this.http.get<Role>(`${this.endpoint}/${id}`);
  }

  create(payload: Role): Observable<Role> {
    return this.http.post<Role>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<Role>): Observable<Role> {
    return this.http.put<Role>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
