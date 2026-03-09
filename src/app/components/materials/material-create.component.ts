import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { materialsResource } from '../../shared/crud/resource-definitions';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-material-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class MaterialCreateComponent {
  protected readonly config = materialsResource;

  constructor(protected readonly service: MaterialService) {}
}
