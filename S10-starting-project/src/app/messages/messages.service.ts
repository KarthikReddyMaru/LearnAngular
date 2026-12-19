import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

  messages = signal<string[]>([]);
  // messages: string[] = [];
  // messages$ = new BehaviorSubject<string[]>([]);

  get allMessages() {
    return this.messages.asReadonly();
    // return [...this.messages];
  }

  constructor() { }

  addMessage(message: string) {
    this.messages.update((msgs) => [...msgs, message]);
    // this.messages = [...this.messages, message];
    // this.messages$.next([...this.messages]);
  }

}
