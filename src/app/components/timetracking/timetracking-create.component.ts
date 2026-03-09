import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Client } from '../../models/client.model';
import { TimeTracking } from '../../models/time-tracking.model';
import { User } from '../../models/user.model';
import { ClientService } from '../../services/client.service';
import { TimeTrackingService } from '../../services/time-tracking.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-timetracking-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './timetracking-create.component.html',
  styleUrl: './timetracking-create.component.css'
})
export class TimetrackingCreateComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly clientService = inject(ClientService);
  private readonly pointageService = inject(TimeTrackingService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly saving = signal(false);
  protected readonly error = signal('');
  protected readonly overlapError = signal('');

  protected readonly users = signal<User[]>([]);
  protected readonly clients = signal<Client[]>([]);
  protected readonly existingPointages = signal<TimeTracking[]>([]);

  protected readonly form = this.fb.nonNullable.group({
    idUtilisateur: [0, [Validators.required, Validators.min(1)]],
    idClient: [0],
    dateHeureDebut: ['', Validators.required],
    dateHeureFin: ['', Validators.required],
    description: ['']
  });

  protected readonly currentDurationMinutes = computed(() => {
    const start = this.parseDate(this.form.controls.dateHeureDebut.value);
    const end = this.parseDate(this.form.controls.dateHeureFin.value);
    if (!start || !end || end <= start) {
      return 0;
    }
    return Math.floor((end.getTime() - start.getTime()) / 60000);
  });

  protected readonly dayTotalMinutes = computed(() => this.computeTotalByRange('day'));
  protected readonly weekTotalMinutes = computed(() => this.computeTotalByRange('week'));
  protected readonly monthTotalMinutes = computed(() => this.computeTotalByRange('month'));

  ngOnInit(): void {
    this.loading.set(true);
    forkJoin({
      users: this.userService.getAll(),
      clients: this.clientService.getAll(),
      pointages: this.pointageService.getAll()
    }).subscribe({
      next: ({ users, clients, pointages }) => {
        this.users.set(users);
        this.clients.set(clients);
        this.existingPointages.set(pointages);
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.loading.set(false);
      }
    });

    this.form.valueChanges.subscribe(() => this.validateBusinessRules());
  }

  protected submit(): void {
    this.validateBusinessRules();

    if (this.form.invalid || !!this.overlapError()) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: TimeTracking = {
      idUtilisateur: Number(this.form.controls.idUtilisateur.value),
      idClient: this.form.controls.idClient.value > 0 ? Number(this.form.controls.idClient.value) : null,
      dateHeureDebut: this.form.controls.dateHeureDebut.value,
      dateHeureFin: this.form.controls.dateHeureFin.value,
      description: this.form.controls.description.value,
      dureeMinutes: this.currentDurationMinutes()
    };

    this.saving.set(true);
    this.error.set('');

    this.pointageService.create(payload).subscribe({
      next: () => {
        this.saving.set(false);
        this.router.navigate(['/timetracking']);
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.saving.set(false);
      }
    });
  }

  protected cancel(): void {
    this.router.navigate(['/timetracking']);
  }

  protected hasControlError(controlName: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected formatDuration(totalMinutes: number): string {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${hours}h ${minutes.toString().padStart(2, '0')}m`;
  }

  private validateBusinessRules(): void {
    this.overlapError.set('');

    const start = this.parseDate(this.form.controls.dateHeureDebut.value);
    const end = this.parseDate(this.form.controls.dateHeureFin.value);

    if (!start || !end) {
      return;
    }

    if (end <= start) {
      this.overlapError.set('La date/heure de fin doit etre strictement superieure a la date/heure de debut.');
      return;
    }

    const userId = Number(this.form.controls.idUtilisateur.value);
    if (!userId) {
      return;
    }

    const overlap = this.existingPointages().some((pointage) => {
      if (pointage.idUtilisateur !== userId || !pointage.dateHeureDebut || !pointage.dateHeureFin) {
        return false;
      }
      const existingStart = this.parseDate(pointage.dateHeureDebut);
      const existingEnd = this.parseDate(pointage.dateHeureFin);
      if (!existingStart || !existingEnd) {
        return false;
      }
      return start < existingEnd && end > existingStart;
    });

    if (overlap) {
      this.overlapError.set('Chevauchement detecte: ce collaborateur a deja un pointage sur cette plage horaire.');
    }
  }

  private computeTotalByRange(mode: 'day' | 'week' | 'month'): number {
    const userId = Number(this.form.controls.idUtilisateur.value);
    if (!userId) {
      return 0;
    }

    const refDate = this.parseDate(this.form.controls.dateHeureDebut.value) ?? new Date();
    const [rangeStart, rangeEnd] = this.getRange(mode, refDate);

    const existingTotal = this.existingPointages()
      .filter((p) => p.idUtilisateur === userId && !!p.dateHeureDebut)
      .filter((p) => {
        const start = this.parseDate(p.dateHeureDebut ?? '');
        return !!start && start >= rangeStart && start <= rangeEnd;
      })
      .reduce((sum, p) => sum + this.extractMinutes(p), 0);

    return existingTotal + this.currentDurationMinutes();
  }

  private getRange(mode: 'day' | 'week' | 'month', ref: Date): [Date, Date] {
    if (mode === 'day') {
      const start = new Date(ref);
      start.setHours(0, 0, 0, 0);
      const end = new Date(ref);
      end.setHours(23, 59, 59, 999);
      return [start, end];
    }

    if (mode === 'week') {
      const d = new Date(ref);
      const day = d.getDay();
      const mondayDelta = day === 0 ? -6 : 1 - day;
      const start = new Date(d);
      start.setDate(d.getDate() + mondayDelta);
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      end.setHours(23, 59, 59, 999);
      return [start, end];
    }

    const start = new Date(ref.getFullYear(), ref.getMonth(), 1, 0, 0, 0, 0);
    const end = new Date(ref.getFullYear(), ref.getMonth() + 1, 0, 23, 59, 59, 999);
    return [start, end];
  }

  private extractMinutes(pointage: TimeTracking): number {
    if (pointage.dureeMinutes && pointage.dureeMinutes > 0) {
      return pointage.dureeMinutes;
    }

    const start = this.parseDate(pointage.dateHeureDebut ?? '');
    const end = this.parseDate(pointage.dateHeureFin ?? '');

    if (!start || !end || end <= start) {
      return 0;
    }

    return Math.floor((end.getTime() - start.getTime()) / 60000);
  }

  private parseDate(value: string): Date | null {
    if (!value) {
      return null;
    }
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
}
