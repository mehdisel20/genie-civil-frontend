import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { timeTrackingResource } from '../../shared/crud/resource-definitions';
import { TimeTrackingService } from '../../services/time-tracking.service';

@Component({
  selector: 'app-timetracking-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class TimetrackingListComponent {
  protected readonly config = timeTrackingResource;

  constructor(protected readonly service: TimeTrackingService) {}
}
