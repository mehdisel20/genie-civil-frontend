import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { vehiclesResource } from '../../shared/crud/resource-definitions';
import { VehicleService } from '../../services/vehicle.service';

@Component({
  selector: 'app-vehicle-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class VehicleEditComponent {
  protected readonly config = vehiclesResource;

  constructor(protected readonly service: VehicleService) {}
}
