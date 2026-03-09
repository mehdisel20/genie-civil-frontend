import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { clientsResource } from '../../shared/crud/resource-definitions';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-client-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class ClientCreateComponent {
  protected readonly config = clientsResource;

  constructor(protected readonly service: ClientService) {}
}
