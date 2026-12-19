import { Component, inject } from '@angular/core';
import { MessagesService } from '../messages.service';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
})
export class MessagesListComponent {

  private messagesService = inject(MessagesService);
  messages = this.messagesService.allMessages

  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    console.log('[MessagesList ', this.messages);
    
    return 'MessagesList Component Debug Output';
  }
}
