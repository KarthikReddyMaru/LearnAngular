import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

  // messages = signal<string[]>([]);
  messages: string[] = [];

  get allMessages() {
    // return this.messages.asReadonly();
    return [...this.messages];
  }

  constructor() { }

  addMessage(message: string) {
    // this.messages.update((msgs) => [...msgs, message]);
    this.messages = [...this.messages, message];
    console.log(this.messages);
    
  }

}
