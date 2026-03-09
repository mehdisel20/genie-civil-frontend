import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { CrudService, FieldDef, ResourceConfig } from './crud.types';

@Component({
  selector: 'app-resource-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resource-form.component.html'
})
export class ResourceFormComponent implements OnInit {
  @Input({ required: true }) config!: ResourceConfig;
  @Input({ required: true }) service!: CrudService<any, any, any>;
  @Input() mode: 'create' | 'edit' = 'create';

  protected loading = false;
  protected saving = false;
  protected errorMessage = '';

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected form = this.fb.group({});
  private currentId: number | null = null;

  ngOnInit(): void {
    this.buildForm();

    if (this.mode === 'edit') {
      const idValue = Number(this.route.snapshot.paramMap.get('id'));
      if (!Number.isNaN(idValue)) {
        this.currentId = idValue;
        this.loadForEdit(idValue);
      }
    }
  }

  protected controlName(field: FieldDef): string {
    return field.key;
  }

  protected hasError(field: FieldDef): boolean {
    const control = this.form.get(field.key);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.buildPayload();
    this.saving = true;
    this.errorMessage = '';

    const action = this.mode === 'edit' && this.currentId !== null
      ? this.service.update(this.currentId, payload)
      : this.service.create(payload);

    action.subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate([this.config.route]);
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.saving = false;
      }
    });
  }

  protected cancel(): void {
    this.router.navigate([this.config.route]);
  }

  private buildForm(): void {
    const controls: Record<string, ReturnType<FormBuilder['control']>> = {};

    this.config.fields.forEach((field) => {
      const validators = field.required ? [Validators.required] : [];
      controls[field.key] = this.fb.control('', validators);
    });

    this.form = this.fb.group(controls);
  }

  private loadForEdit(id: number): void {
    this.loading = true;
    this.service.getById(id).subscribe({
      next: (data) => {
        this.config.fields.forEach((field) => {
          const rawValue = data[field.key];
          const value = Array.isArray(rawValue)
            ? rawValue.join(',')
            : rawValue === undefined || rawValue === null
              ? ''
              : String(rawValue);
          this.form.get(field.key)?.setValue(value);
        });
        this.loading = false;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.loading = false;
      }
    });
  }

  private buildPayload(): Record<string, unknown> {
    const raw = this.form.getRawValue() as Record<string, unknown>;
    const payload: Record<string, unknown> = {};

    this.config.fields.forEach((field) => {
      const value = raw[field.key];

      if (field.key === 'roleIds' && typeof value === 'string') {
        payload[field.key] = value
          .split(',')
          .map((part) => Number(part.trim()))
          .filter((id) => !Number.isNaN(id));
        return;
      }

      if (field.type === 'number') {
        const numericValue = Number(value);
        payload[field.key] = Number.isNaN(numericValue) ? null : numericValue;
        return;
      }

      payload[field.key] = value;
    });

    return payload;
  }
}
