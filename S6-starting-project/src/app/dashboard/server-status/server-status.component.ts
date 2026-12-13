import { Component, effect, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent implements OnInit, OnDestroy {

  currentStatus = signal<'online' | 'offline' | 'unknown'>('online');
  private intervalId?: number;

  constructor() {
    console.log('Initialised server status');
    
    // effect(() => {
    //   console.log("Constructor: " + this.currentStatus());
    // })
  }

  ngOnInit(): void {

    this.intervalId = setInterval(() => {
      const rdm = Math.random();
      if (rdm < 0.5)
        this.currentStatus.set('online');
      else if (rdm < 0.9)
        this.currentStatus.set('offline');
      else
        this.currentStatus.set('unknown');
    }, 5000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }
}
