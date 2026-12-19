import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { filter, interval, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {

  private destroyRef = inject(DestroyRef);

  constructor() { }

  ngOnInit(): void {
    const sub = interval(1000).pipe(
      map((val) => val * 2),
      filter(val => val % 5 === 0)
    ).subscribe((val) => console.log(val));
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }

}
