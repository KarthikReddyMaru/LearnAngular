import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Place } from '../place.model';
import { PlacesContainerComponent } from '../places-container/places-container.component';
import { PlacesComponent } from '../places.component';
import { PlacesService } from '../places.service';

@Component({
  selector: 'app-user-places',
  standalone: true,
  templateUrl: './user-places.component.html',
  styleUrl: './user-places.component.css',
  imports: [PlacesContainerComponent, PlacesComponent],
})
export class UserPlacesComponent implements OnInit {

  private placesService = inject(PlacesService);
  private destroyRef = inject(DestroyRef);

  places = this.placesService.loadedUserPlaces;
  loading = signal<boolean>(true);
  error = signal<string | undefined>(undefined);

  ngOnInit(): void {
    const subscription = this.placesService.loadUserPlaces()
      .subscribe({
        complete: () => this.loading.set(false),
        error: (e: Error) => this.error.set(e.message)
      });
    this.destroyRef.onDestroy(() => { subscription.unsubscribe() });
  }

  onSelectPlace(place: Place) {
    this.placesService.removeUserPlace(place).subscribe();
  }
}
