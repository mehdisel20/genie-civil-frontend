import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { clientsResource } from '../../shared/crud/resource-definitions';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class ClientEditComponent {
  protected readonly config = clientsResource;

  constructor(protected readonly service: ClientService) {}
}
