import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { vehiclesResource } from '../../shared/crud/resource-definitions';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  selector: 'app-vehicle-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class VehicleCreateComponent {
  protected readonly config = vehiclesResource;

  constructor(protected readonly service: VehicleService) {}
}
