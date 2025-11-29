import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RebootPageComponent } from './reboot-page.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RebootPageComponent],
  template: `<app-reboot-page></app-reboot-page>`,
})
export class AppComponent {}
