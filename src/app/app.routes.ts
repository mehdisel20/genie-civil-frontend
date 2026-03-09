import { Routes } from '@angular/router';

import { DashboardPageComponent } from './pages/dashboard/dashboard.page';
import { AdminLayoutComponent } from './shared/layout/admin-layout.component';

import { UsersListComponent } from './components/users/users-list.component';
import { UserCreateComponent } from './components/users/user-create.component';
import { UserEditComponent } from './components/users/user-edit.component';
import { RolesListComponent } from './components/roles/roles-list.component';
import { RoleCreateComponent } from './components/roles/role-create.component';
import { RoleEditComponent } from './components/roles/role-edit.component';
import { ClientsListComponent } from './components/clients/clients-list.component';
import { ClientCreateComponent } from './components/clients/client-create.component';
import { ClientEditComponent } from './components/clients/client-edit.component';
import { VehiclesListComponent } from './components/vehicles/vehicles-list.component';
import { VehicleCreateComponent } from './components/vehicles/vehicle-create.component';
import { VehicleEditComponent } from './components/vehicles/vehicle-edit.component';
import { MaterialsListComponent } from './components/materials/materials-list.component';
import { MaterialCreateComponent } from './components/materials/material-create.component';
import { MaterialEditComponent } from './components/materials/material-edit.component';
import { PlanningListComponent } from './components/planning/planning-list.component';
import { PlanningCreateComponent } from './components/planning/planning-create.component';
import { PlanningEditComponent } from './components/planning/planning-edit.component';
import { MissionsListComponent } from './components/missions/missions-list.component';
import { MissionCreateComponent } from './components/missions/mission-create.component';
import { MissionEditComponent } from './components/missions/mission-edit.component';
import { TimetrackingListComponent } from './components/timetracking/timetracking-list.component';
import { TimetrackingCreateComponent } from './components/timetracking/timetracking-create.component';
import { TimetrackingEditComponent } from './components/timetracking/timetracking-edit.component';
import { FilesListComponent } from './components/files/files-list.component';
import { FileCreateComponent } from './components/files/file-create.component';
import { FileEditComponent } from './components/files/file-edit.component';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPageComponent },

      { path: 'users', component: UsersListComponent },
      { path: 'users/create', component: UserCreateComponent },
      { path: 'users/edit/:id', component: UserEditComponent },

      { path: 'roles', component: RolesListComponent },
      { path: 'roles/create', component: RoleCreateComponent },
      { path: 'roles/edit/:id', component: RoleEditComponent },

      { path: 'clients', component: ClientsListComponent },
      { path: 'clients/create', component: ClientCreateComponent },
      { path: 'clients/edit/:id', component: ClientEditComponent },

      { path: 'vehicles', component: VehiclesListComponent },
      { path: 'vehicles/create', component: VehicleCreateComponent },
      { path: 'vehicles/edit/:id', component: VehicleEditComponent },

      { path: 'materials', component: MaterialsListComponent },
      { path: 'materials/create', component: MaterialCreateComponent },
      { path: 'materials/edit/:id', component: MaterialEditComponent },

      { path: 'planning', component: PlanningListComponent },
      { path: 'planning/create', component: PlanningCreateComponent },
      { path: 'planning/edit/:id', component: PlanningEditComponent },

      { path: 'missions', component: MissionsListComponent },
      { path: 'missions/create', component: MissionCreateComponent },
      { path: 'missions/edit/:id', component: MissionEditComponent },

      { path: 'timetracking', component: TimetrackingListComponent },
      { path: 'timetracking/create', component: TimetrackingCreateComponent },
      { path: 'timetracking/edit/:id', component: TimetrackingEditComponent },

      { path: 'files', component: FilesListComponent },
      { path: 'files/create', component: FileCreateComponent },
      { path: 'files/edit/:id', component: FileEditComponent }
    ]
  },
  { path: '**', redirectTo: '' }
];
