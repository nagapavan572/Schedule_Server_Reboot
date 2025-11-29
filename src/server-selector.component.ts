import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Server } from './reboot.types';

@Component({
  selector: 'app-server-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="field">
  <label class="field-label">Select server    </label>
  <select
    class="field-input"
    [ngModel]="selectedServerId"
    (ngModelChange)="selectedServerIdChange.emit($event)"
  >
    <option value="" disabled>Select a server</option>
    <option *ngFor="let srv of servers" [value]="srv.id">
      {{ srv.name }}
    </option>
  </select>
</div>

  `,
})
export class ServerSelectorComponent {
  @Input() servers: Server[] = [];
  @Input() selectedServerId = '';
  @Output() selectedServerIdChange = new EventEmitter<string>();
}
