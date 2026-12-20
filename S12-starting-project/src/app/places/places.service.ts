import { DestroyRef, inject, Injectable, signal } from '@angular/core';

import { Place } from './place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, tap, throwError } from 'rxjs';
import { ErrorService } from '../shared/modal/error-modal/error.service';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {

  private httpClient = inject(HttpClient);
  private errorService = inject(ErrorService);

  private baseUrl = 'http://localhost:3000';
  private userPlaces = signal<Place[]>([]);
  loadedUserPlaces = this.userPlaces.asReadonly();

  loadAvailablePlaces() {
    return this.fetchPlaces("/places", "Unable to load available places.");
  }

  loadUserPlaces() {
    return this.fetchPlaces("/user-places", "Unable to load fav places.")
      .pipe(tap(userPlaces => this.userPlaces.set(userPlaces)));
  }

  addPlaceToUserPlaces(place: Place) {

    return this.httpClient.put(this.baseUrl + '/user-places', { placeId: place.id }, { observe: 'body' })
      .pipe(
        tap({
          next: (data) => {
            if (!this.userPlaces().some(p => p.id == place.id)) {
              this.userPlaces.update(places => [...places, place]);
            }
          },
          error: (err) => {
            this.errorService.setError('Unable to add to fav list');
          }
        })
      );
  }

  removeUserPlace(place: Place) {
    return this.httpClient.delete(this.baseUrl + '/user-places/' + place.id)
      .pipe(tap({
        next: (val) => this.userPlaces.update(places => places.filter(p => p.id !== place.id))
      }));
  }

  private fetchPlaces(path: string, msg: string): Observable<Place[]> {
    return this.httpClient.get<{ places: Place[] }>(this.baseUrl + path)
      .pipe(
        map(res => res.places),
        catchError((err, obs) => {
          console.log(err);
          return throwError(() => new Error(msg))
        })
      );
  }
}
