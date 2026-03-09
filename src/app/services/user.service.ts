import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { User, UserCreatePayload } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly endpoint = `${environment.apiUrl}/utilisateurs`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.endpoint);
  }

  getById(id: number): Observable<User> {
    return this.http.get<User>(`${this.endpoint}/${id}`);
  }

  create(payload: UserCreatePayload): Observable<User> {
    return this.http.post<User>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<UserCreatePayload>): Observable<User> {
    return this.http.put<User>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
