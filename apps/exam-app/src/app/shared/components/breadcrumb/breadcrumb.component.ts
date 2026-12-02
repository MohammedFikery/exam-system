import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { BreadcrumbItem } from '@shared/interfaces/breadcrumb-item.interface';

@Component({
  selector: 'app-breadcrumb',
  imports: [RouterLink],
  templateUrl: './breadcrumb.component.html',
})
export class BreadcrumbComponent {
  readonly items = input.required<readonly BreadcrumbItem[]>();
}
