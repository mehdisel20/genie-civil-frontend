import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { usersResource } from '../../shared/crud/resource-definitions';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class UserEditComponent {
  protected readonly config = usersResource;

  constructor(protected readonly service: UserService) {}
}
