import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { planningResource } from '../../shared/crud/resource-definitions';
import { PlanningService } from '../../services/planning.service';

@Component({
  selector: 'app-planning-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class PlanningEditComponent {
  protected readonly config = planningResource;

  constructor(protected readonly service: PlanningService) {}
}
