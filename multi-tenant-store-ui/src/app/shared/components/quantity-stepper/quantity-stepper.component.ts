import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-quantity-stepper',
  standalone: true,
  templateUrl: './quantity-stepper.component.html'
})
export class QuantityStepperComponent {
  @Input() quantity = 1;
  @Input() min = 1;
  @Input() max = 99;
  @Output() quantityChange = new EventEmitter<number>();

  decrement(): void {
    if (this.quantity > this.min) {
      this.quantityChange.emit(this.quantity - 1);
    }
  }

  increment(): void {
    if (this.quantity < this.max) {
      this.quantityChange.emit(this.quantity + 1);
    }
  }
}
