import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Place } from '../place.model';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { PlacesComponent } from '../places.component';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-available-places',
  standalone: true,
  templateUrl: './available-places.component.html',
  styleUrl: './available-places.component.css',
  imports: [PlacesComponent, PlacesContainerComponent],
})
export class AvailablePlacesComponent implements OnInit {

  private placesService = inject(PlacesService);
  private destroyRef = inject(DestroyRef);

  places = signal<Place[] | undefined>(undefined);
  loading = signal<boolean>(true);
  error = signal<string | undefined>(undefined);

  ngOnInit(): void {
    const subscription = this.placesService.loadAvailablePlaces()
      .subscribe({
        next: (res) => { this.places.set(res); },
        complete: () => this.loading.set(false),
        error: (e: Error) => this.error.set(e.message)
      });
    this.destroyRef.onDestroy(() => { subscription.unsubscribe() });
  }

  OnSelectPlace(place: Place) {
    this.placesService.addPlaceToUserPlaces(place).subscribe();
  }
}
