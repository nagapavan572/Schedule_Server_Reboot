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
    <div class="page">
      <h2>Schedule server reboot</h2>

      <div *ngIf="loadingServers" class="status">Loading servers...</div>

      <div *ngIf="!loadingServers">
        <app-server-selector
          [servers]="servers"
          [(selectedServerId)]="selectedServerId">
        </app-server-selector>

        <app-reboot-scheduler
          [(scheduledAt)]="scheduledAt">
        </app-reboot-scheduler>

        <button
          class="primary-btn"
          (click)="submit()"
          [disabled]="submitting || !selectedServerId || !scheduledAt">
          {{ submitting ? 'Scheduling...' : 'Schedule reboot' }}
        </button>

        <p *ngIf="successMessage" class="success">
          {{ successMessage }}
        </p>
      </div>
    </div>
  `,
  styles: [
    `
    .page {
      max-width: 420px;
      margin: 2rem auto;
      padding: 1.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-family: Arial, sans-serif;
    }
    h2 {
      margin-top: 0;
      margin-bottom: 1rem;
    }
    .field-label {
      display: block;
      margin-top: 1rem;
      margin-bottom: 0.25rem;
      font-weight: 600;
    }
    .field-input {
      width: 100%;
      padding: 0.4rem;
      box-sizing: border-box;
    }
    .primary-btn {
      margin-top: 1.5rem;
      padding: 0.5rem 1rem;
      cursor: pointer;
    }
    .success {
      margin-top: 1rem;
      color: green;
    }
    .status {
      margin-top: 0.5rem;
      font-size: 0.9rem;
    }
  `,
  ],
})
export class RebootPageComponent implements OnInit {
  servers: Server[] = [];
  loadingServers = true;

  selectedServerId = '';
  scheduledAt = '';

  submitting = false;
  successMessage = '';

  constructor(private rebootService: RebootService) {}

  ngOnInit(): void {
    this.rebootService.getServers().subscribe((list) => {
      this.servers = list;
      this.loadingServers = false;
    });
  }

  submit(): void {
    this.successMessage = '';

    if (!this.selectedServerId || !this.scheduledAt) {
      return;
    }

    this.submitting = true;

    this.rebootService
      .scheduleReboot({
        serverId: this.selectedServerId,
        scheduledAt: this.scheduledAt,
      })
      .subscribe(() => {
        this.submitting = false;
        this.successMessage = 'Reboot successfully scheduled.';
      });
  }
}
