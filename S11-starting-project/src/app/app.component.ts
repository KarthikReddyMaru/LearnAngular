import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { filter, interval, map, Observable } from 'rxjs';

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
  interval = toSignal(this.interval$, { initialValue: 0 });

  customIntervel$ = new Observable<number>((subscriber) => {
    let counter = 0;
    setInterval(() => {
      if (counter > 10) {
        subscriber.complete();
      }
      subscriber.next(counter);
      counter++;
    }, 1000);
  });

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

    // const sub = this.counter$.subscribe((val) => console.log(`Button is clicked ${val} times`));
    // this.destroyRef.onDestroy(() => sub.unsubscribe());

    const subscription = this.customIntervel$.subscribe((val) => console.log(`Number: ${val}`));
    this.destroyRef.onDestroy(() => subscription.unsubscribe());

    setTimeout(() => {
      console.log('Timer expired!');
      const subscription = this.customIntervel$.subscribe((val) => console.log(`Number inside timeout: ${val}`));
      this.destroyRef.onDestroy(() => subscription.unsubscribe());
    }, 5000);

  }


  onClick() {
    this.counter.update(c => c + 1);
  }

}
