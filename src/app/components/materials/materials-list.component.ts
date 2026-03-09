import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { materialsResource } from '../../shared/crud/resource-definitions';
import { MaterialService } from '../../services/material.service';

@Component({
  selector: 'app-materials-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class MaterialsListComponent {
  protected readonly config = materialsResource;

  constructor(protected readonly service: MaterialService) {}
}
