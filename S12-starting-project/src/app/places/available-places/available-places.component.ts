import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Place } from '../place.model';
import { PlacesComponent } from '../places.component';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, retry } from 'rxjs';

@Component({
  selector: 'app-available-places',
  standalone: true,
  templateUrl: './available-places.component.html',
  styleUrl: './available-places.component.css',
  imports: [PlacesComponent, PlacesContainerComponent],
})
export class AvailablePlacesComponent implements OnInit {

  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  places = signal<Place[] | undefined>(undefined);
  loading = signal<boolean>(true);
  error = signal<string | undefined>(undefined);

  ngOnInit(): void {
    const subscription = this.httpClient
      .get<{ places: Place[] }>('http://localhost:3000/places', { observe: 'response' })
      .pipe(
        retry(2),
        map(res => res.body?.places),
        catchError((err, obs) => {
          console.log(err);
          throw new Error('Something went wrong');
        })
      )
      .subscribe({
        next: (res) => { this.places.set(res); },
        complete: () => this.loading.set(false),
        error: (e: Error) => this.error.set(e.message)
      });
    this.destroyRef.onDestroy(() => { subscription.unsubscribe() });
  }



}
