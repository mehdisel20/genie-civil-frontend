import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { rolesResource } from '../../shared/crud/resource-definitions';
import { RoleService } from '../../services/role.service';

@Component({
  selector: 'app-role-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class RoleCreateComponent {
  protected readonly config = rolesResource;

  constructor(protected readonly service: RoleService) {}
}
