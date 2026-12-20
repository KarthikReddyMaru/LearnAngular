import { DestroyRef, inject, Injectable, signal } from '@angular/core';

import { Place } from './place.model';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PlacesService {

  private httpClient = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  private baseUrl = 'http://localhost:3000';

  loadAvailablePlaces() {
    return this.fetchPlaces("/places", "Unable to load available places.");
  }

  loadUserPlaces() {
    return this.fetchPlaces("/user-places", "Unable to load fav places.");
  }

  addPlaceToUserPlaces(placeId: string) {
    return this.httpClient.put(this.baseUrl + '/user-places', { placeId }).subscribe();
  }

  removeUserPlace(place: Place) { }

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
