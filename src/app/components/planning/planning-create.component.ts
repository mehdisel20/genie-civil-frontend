import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { planningResource } from '../../shared/crud/resource-definitions';
import { PlanningService } from '../../services/planning.service';

@Component({
  selector: 'app-planning-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class PlanningCreateComponent {
  protected readonly config = planningResource;

  constructor(protected readonly service: PlanningService) {}
}
