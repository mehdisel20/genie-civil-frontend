import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { ProjectFile } from '../models/file.model';

@Injectable({ providedIn: 'root' })
export class FileService {
  private readonly endpoint = `${environment.apiUrl}/fichiers`;

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<ProjectFile[]> {
    return this.http.get<ProjectFile[]>(this.endpoint);
  }

  getById(id: number): Observable<ProjectFile> {
    return this.http.get<ProjectFile>(`${this.endpoint}/${id}`);
  }

  getByMission(missionId: number): Observable<ProjectFile[]> {
    return this.http.get<ProjectFile[]>(`${this.endpoint}/mission/${missionId}`);
  }

  create(payload: ProjectFile): Observable<ProjectFile> {
    return this.http.post<ProjectFile>(this.endpoint, payload);
  }

  update(id: number, payload: Partial<ProjectFile>): Observable<ProjectFile> {
    return this.http.put<ProjectFile>(`${this.endpoint}/${id}`, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
