import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { rolesResource } from '../../shared/crud/resource-definitions';
import { RoleService } from '../../services/role.service';

@Component({
  selector: 'app-roles-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class RolesListComponent {
  protected readonly config = rolesResource;

  constructor(protected readonly service: RoleService) {}
}
