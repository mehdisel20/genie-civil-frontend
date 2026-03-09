import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { missionsResource } from '../../shared/crud/resource-definitions';
import { MissionService } from '../../services/mission.service';

@Component({
  selector: 'app-mission-edit',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="edit"></app-resource-form>'
})
export class MissionEditComponent {
  protected readonly config = missionsResource;

  constructor(protected readonly service: MissionService) {}
}
