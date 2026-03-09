import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { timeTrackingResource } from '../../shared/crud/resource-definitions';
import { TimeTrackingService } from '../../services/time-tracking.service';

@Component({
  selector: 'app-timetracking-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class TimetrackingEditComponent {
  protected readonly config = timeTrackingResource;

  constructor(protected readonly service: TimeTrackingService) {}
}
