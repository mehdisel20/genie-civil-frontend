import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { missionsResource } from '../../shared/crud/resource-definitions';
import { MissionService } from '../../services/mission.service';

@Component({
  selector: 'app-mission-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class MissionCreateComponent {
  protected readonly config = missionsResource;

  constructor(protected readonly service: MissionService) {}
}
