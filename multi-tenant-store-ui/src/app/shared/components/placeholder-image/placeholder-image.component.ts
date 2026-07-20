import { Component, Input, computed, signal } from '@angular/core';
import { initialsFromString } from '../../utils/color-hash';

@Component({
  selector: 'app-placeholder-image',
  standalone: true,
  templateUrl: './placeholder-image.component.html'
})
export class PlaceholderImageComponent {
  private readonly seedSignal = signal('');

  @Input({ required: true })
  set seed(value: string) {
    this.seedSignal.set(value ?? '');
  }

  @Input({ required: true }) themeColors!: { primary: string; secondary: string };

  readonly initials = computed(() => initialsFromString(this.seedSignal()));
}
