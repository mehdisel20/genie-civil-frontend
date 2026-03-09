import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { missionsResource } from '../../shared/crud/resource-definitions';
import { MissionService } from '../../services/mission.service';

@Component({
  selector: 'app-missions-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class MissionsListComponent {
  protected readonly config = missionsResource;

  constructor(protected readonly service: MissionService) {}
}
