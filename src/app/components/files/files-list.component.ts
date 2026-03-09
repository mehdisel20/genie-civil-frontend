import { Component } from '@angular/core';

import { ResourceListComponent } from '../../shared/crud/resource-list.component';
import { filesResource } from '../../shared/crud/resource-definitions';
import { FileService } from '../../services/file.service';

@Component({
  selector: 'app-files-list',
  standalone: true,
  imports: [ResourceListComponent],
  template: '<app-resource-list [config]="config" [service]="service"></app-resource-list>'
})
export class FilesListComponent {
  protected readonly config = filesResource;

  constructor(protected readonly service: FileService) {}
}
