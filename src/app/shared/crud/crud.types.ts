import { Observable } from 'rxjs';

export interface CrudService<T, C = Partial<T>, U = Partial<T>> {
  getAll(): Observable<T[]>;
  getById(id: number): Observable<T>;
  create(payload: C): Observable<T>;
  update(id: number, payload: U): Observable<T>;
  delete(id: number): Observable<void>;
}

export interface ColumnDef {
  key: string;
  label: string;
}

export interface FieldDef {
  key: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'datetime-local';
  required?: boolean;
}

export interface ResourceConfig {
  title: string;
  route: string;
  idKey: string;
  columns: ColumnDef[];
  fields: FieldDef[];
  supportsDelete?: boolean;
}
