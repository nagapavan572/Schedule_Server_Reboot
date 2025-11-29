import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RebootService } from './reboot.service';
import { Server } from './reboot.types';
import { ServerSelectorComponent } from './server-selector.component';
import { RebootSchedulerComponent } from './reboot-scheduler.component';

@Component({
  selector: 'app-reboot-page',
  standalone: true,
  imports: [CommonModule, ServerSelectorComponent, RebootSchedulerComponent],
  template: `
    <div class="reboot-card">
      <h2>Schedule server reboot</h2>

      <div *ngIf="loadingServers" class="status">Loading list of servers...</div>

      <div *ngIf="!loadingServers">
        <div class="form-row">
          <app-server-selector
            [servers]="servers"
            [(selectedServerId)]="selectedServerId">
          </app-server-selector>

          <app-reboot-scheduler
            [(scheduledAt)]="scheduledAt">
            [minDateTime]="minDateTime">
          </app-reboot-scheduler>
        </div>

        <p *ngIf="!isFutureSelection && scheduledAt" class="error">
          Please choose a time in the future.
        </p>


        <button
          class="primary-btn"
          (click)="submit()"
          [disabled]="submitting || !isFormValid">
          {{ submitting ? 'Scheduling…' : 'Schedule reboot' }}
        </button>

        <p *ngIf="successMessage" class="success">
          {{ successMessage }}
        </p>
      </div>
    </div>
  `,
  styles: [`
    .reboot-card {
      max-width: 480px;
      margin: 3rem auto;
      padding: 1.75rem 2rem;
      border-radius: 8px;
      border: 1px solid #e0e0e0;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: #ffffff;
    }

    h2 {
      margin: 0 0 1.25rem;
      font-size: 1.4rem;
    }

    .form-row {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
      align-items: flex-end;
      margin-bottom: 1.25rem;
    }

    .primary-btn {
      padding: 0.5rem 1.4rem;
      border-radius: 4px;
      border: 1px solid #1976d2;
      background: #1976d2;
      colour: #ffffff;
      font-size: 0.95rem;
      cursor: pointer;
    }

    .primary-btn:disabled {
      opacity: 0.65;
      cursor: default;
    }

    .primary-btn:not(:disabled):hover {
      background: #145ea6;
      border-colour: #145ea6;
    }

    .success {
      margin-top: 1rem;
      font-size: 0.95rem;
      colour: #2e7d32;
    }

    .status {
      font-size: 0.9rem;
      colour: #555555;
    }
  `]
})
export class RebootPageComponent implements OnInit{
  servers: Server[] = [];
  loadingServers = true;

  selectedServerId = '';
  scheduledAt = '';

  submitting = false;
  successMessage = '';

  minDateTime = '';

  constructor(private rebootService: RebootService) {}

  ngOnInit(): void {
    // set minimum selectable time to now, with seconds stripped
    const now = new Date();
    now.setSeconds(0, 0);
    this.minDateTime = now.toISOString().slice(0, 16);

    this.rebootService.getServers().subscribe(list => {
      this.servers = list;
      this.loadingServers = false;
    });
  }
  // check if the chosen time is in the future
  get isFutureSelection(): boolean {
    if (!this.scheduledAt || !this.minDateTime) {
      return false;
    }
    // strings are comparable because both are in YYYY-MM-DDTHH:mm format
    return this.scheduledAt >= this.minDateTime;
  }

  // overall form validity
  get isFormValid(): boolean {
    return !!this.selectedServerId && !!this.scheduledAt && this.isFutureSelection;
  }
  submit(): void {
    this.successMessage = '';

    if (!this.selectedServerId || !this.scheduledAt) {
      return;
    }

    this.submitting = true;

    this.rebootService.scheduleReboot({
      serverId: this.selectedServerId,
      scheduledAt: this.scheduledAt
    }).subscribe(() => {
      this.submitting = false;
      this.successMessage = 'Reboot successfully scheduled.';
    });
  }  
}
