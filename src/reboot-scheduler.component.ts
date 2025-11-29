import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reboot-scheduler',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <label class="field-label">Schedule time</label>
    <input
      class="field-input"
      type="datetime-local"
      [ngModel]="scheduledAt"
      (ngModelChange)="scheduledAtChange.emit($event)"
    />
  `,
})
export class RebootSchedulerComponent {
  @Input() scheduledAt = '';
  @Output() scheduledAtChange = new EventEmitter<string>();
}
