import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { planningResource } from '../../shared/crud/resource-definitions';
import { PlanningService } from '../../services/planning.service';

@Component({
  selector: 'app-planning-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class PlanningListComponent {
  protected readonly config = planningResource;

  constructor(protected readonly service: PlanningService) {}
}
