import { Component, Input } from '@angular/core';

let instanceCounter = 0;

@Component({
  selector: 'app-seal-badge',
  standalone: true,
  templateUrl: './seal-badge.component.html'
})
export class SealBadgeComponent {
  readonly pathId = `seal-path-${instanceCounter++}`;

  @Input({ required: true }) ringText!: string;
  @Input({ required: true }) centerText!: string;
}
