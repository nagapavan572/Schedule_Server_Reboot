import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reboot-scheduler',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="field">
  <label class="field-label">Schedule time  </label>
  <input
    class="field-input"
    type="datetime-local"
    [min]="minDateTime"
    [ngModel]="scheduledAt"
    (ngModelChange)="scheduledAtChange.emit($event)"
  />
</div>
  `,
})
export class RebootSchedulerComponent {
  @Input() scheduledAt = '';
  @Input() minDateTime = '';
  @Output() scheduledAtChange = new EventEmitter<string>();
}
