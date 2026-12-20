import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ErrorService {

  private _error = signal<string | undefined>(undefined);
  error = this._error.asReadonly();

  constructor() { }

  setError(msg: string) {
    this._error.set(msg);
  }

  clearError() {
    this._error.set(undefined);
  }

}
