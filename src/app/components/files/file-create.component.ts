import { Component } from '@angular/core';

import { ResourceFormComponent } from '../../shared/crud/resource-form.component';
import { filesResource } from '../../shared/crud/resource-definitions';
import { FileService } from '../../services/file.service';

@Component({
  selector: 'app-file-create',
  standalone: true,
  imports: [ResourceFormComponent],
  template: '<app-resource-form [config]="config" [service]="service" mode="create"></app-resource-form>'
})
export class FileCreateComponent {
  protected readonly config = filesResource;

  constructor(protected readonly service: FileService) {}
}
