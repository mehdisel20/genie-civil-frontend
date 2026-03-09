import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { TimeTracking, TimeTrackingSummary } from '../models/time-tracking.model';

@Injectable({ providedIn: 'root' })
export class TimeTrackingService {
  private readonly endpoint = `${environment.apiUrl}/pointages`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<TimeTracking[]> {
    return this.http.get<TimeTracking[]>(this.endpoint);
  }

  getById(id: number): Observable<TimeTracking> {
    return this.http.get<TimeTracking>(`${this.endpoint}/${id}`);
  }

  create(payload: TimeTracking): Observable<TimeTracking> {
    return this.http.post<TimeTracking>(this.endpoint, payload);
  }

  getSummaryForUser(userId: number, date?: string): Observable<TimeTrackingSummary> {
    const query = date ? `?date=${date}` : '';
    return this.http.get<TimeTrackingSummary>(`${this.endpoint}/summary/user/${userId}${query}`);
  }

  getGlobalSummary(date?: string): Observable<TimeTrackingSummary> {
    const query = date ? `?date=${date}` : '';
    return this.http.get<TimeTrackingSummary>(`${this.endpoint}/summary/global${query}`);
  }

  update(id: number, payload: Partial<TimeTracking>): Observable<TimeTracking> {
    return this.http.put<TimeTracking>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
