import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { clientsResource } from '../../shared/crud/resource-definitions';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-clients-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class ClientsListComponent {
  protected readonly config = clientsResource;

  constructor(protected readonly service: ClientService) {}
}
