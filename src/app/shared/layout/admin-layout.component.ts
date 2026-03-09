import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  protected readonly navItems = [
    { label: 'Tableau de bord', route: '/dashboard', icon: 'pi pi-home' },
    { label: 'Utilisateurs', route: '/users', icon: 'pi pi-users' },
    { label: 'Roles', route: '/roles', icon: 'pi pi-id-card' },
    { label: 'Clients', route: '/clients', icon: 'pi pi-briefcase' },
    { label: 'Vehicules', route: '/vehicles', icon: 'pi pi-car' },
    { label: 'Materiels', route: '/materials', icon: 'pi pi-box' },
    { label: 'Planification', route: '/planning', icon: 'pi pi-calendar' },
    { label: 'Missions', route: '/missions', icon: 'pi pi-map' },
    { label: 'Pointage', route: '/timetracking', icon: 'pi pi-clock' },
    { label: 'Fichiers', route: '/files', icon: 'pi pi-folder-open' }
  ];
}
