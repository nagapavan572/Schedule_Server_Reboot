import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Server, RebootRequest } from './reboot.types';

@Injectable({
  providedIn: 'root',
})
export class RebootService {
  private servers: Server[] = [
    { id: 'srv1', name: 'Web server 1' },
    { id: 'srv2', name: 'Web server 2' },
    { id: 'srv3', name: 'Database server' },
  ];

  getServers(): Observable<Server[]> {
    // pretend this is an API call
    return of(this.servers).pipe(delay(2));
  }

  scheduleReboot(request: RebootRequest): Observable<{ success: boolean }> {
    console.log('Reboot scheduled', request);
    // pretend this is an API call
    return of({ success: true }).pipe(delay(300));
  }
}
