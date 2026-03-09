import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { vehiclesResource } from '../../shared/crud/resource-definitions';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  selector: 'app-vehicles-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class VehiclesListComponent {
  protected readonly config = vehiclesResource;

  constructor(protected readonly service: VehicleService) {}
}
