import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

  messages = signal<string[]>([]);

  get allMessages() {
    return this.messages.asReadonly();
  }

  constructor() { }

  addMessage(message: string) {
    this.messages.update((msgs) => [...msgs, message]);
  }

}
