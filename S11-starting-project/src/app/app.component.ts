import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { filter, interval, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  // private destroyRef = inject(DestroyRef);
  counter = signal(0);

  constructor() { 
    effect(() => {
      console.log(`Button is clicked ${this.counter()} times`);
    });
  }

  ngOnInit(): void {
    // const sub = interval(1000).pipe(
    //   map((val) => val * 2),
    //   filter(val => val % 5 === 0)
    // ).subscribe((val) => console.log(val));
    // this.destroyRef.onDestroy(() => sub.unsubscribe());
  }


  onClick() {
    this.counter.update(c => c + 1);
  }

}
