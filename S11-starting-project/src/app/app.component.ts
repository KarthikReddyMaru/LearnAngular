import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { filter, interval, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  private destroyRef = inject(DestroyRef);

  counter = signal(0);
  counter$ = toObservable(this.counter)

  interval$ = interval(1000).pipe(map((val) => val * 1));
  interval = toSignal(this.interval$);

  constructor() {
    // effect(() => {

    // });
  }

  ngOnInit(): void {
    // const sub = interval(1000).pipe(
    //   map((val) => val * 2),
    //   filter(val => val % 5 === 0)
    // ).subscribe((val) => console.log(val));
    // this.destroyRef.onDestroy(() => sub.unsubscribe());

    const sub = this.counter$.subscribe((val) => console.log(`Button is clicked ${val} times`));
    this.destroyRef.onDestroy(() => sub.unsubscribe());

  }


  onClick() {
    this.counter.update(c => c + 1);
  }

}
