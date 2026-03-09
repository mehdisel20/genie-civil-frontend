import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { usersResource } from '../../shared/crud/resource-definitions';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class UsersListComponent {
  protected readonly config = usersResource;

  constructor(protected readonly service: UserService) {}
}
