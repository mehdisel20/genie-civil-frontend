import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Input, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

import { CrudService, ResourceConfig } from './crud.types';

@Component({
  selector: 'app-resource-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resource-list.component.html'
})
export class ResourceListComponent implements OnInit {
  @Input({ required: true }) config!: ResourceConfig;
  @Input({ required: true }) service!: CrudService<any, any, any>;

  protected rows: Record<string, unknown>[] = [];
  protected loading = false;
  protected errorMessage = '';

  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.load();
  }

  protected load(): void {
    this.loading = true;
    this.errorMessage = '';

    this.service.getAll().subscribe({
      next: (data) => {
        this.rows = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  protected goToCreate(): void {
    this.router.navigate([`${this.config.route}/create`]);
  }

  protected goToEdit(row: Record<string, unknown>): void {
    const id = row[this.config.idKey];
    if (typeof id === 'number') {
      this.router.navigate([`${this.config.route}/edit`, id]);
    }
  }

  protected deleteRow(row: Record<string, unknown>): void {
    if (!this.config.supportsDelete) {
      return;
    }

    const id = row[this.config.idKey];
    if (typeof id !== 'number') {
      return;
    }

    if (!window.confirm('Supprimer cet enregistrement ?')) {
      return;
    }

    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.cdr.detectChanges();
      }
    });
  }

  protected cellValue(row: Record<string, unknown>, key: string): string {
    const value = row[key];
    if (value === null || value === undefined) {
      return '';
    }
    return String(value);
  }
}
