import { Component, ElementRef, EventEmitter, Output, ViewChild } from '@angular/core';
import { ButtonComponent } from '../../../shared/button/button.component';
import { ControlComponent } from '../../../shared/control/control.component';
import { FormsModule } from '@angular/forms';
import { NewTicket } from './new-ticket.model';

@Component({
  selector: 'app-new-ticket',
  standalone: true,
  imports: [ButtonComponent, ControlComponent, FormsModule],
  templateUrl: './new-ticket.component.html',
  styleUrl: './new-ticket.component.css'
})
export class NewTicketComponent {

  @ViewChild('form') private form?: ElementRef<HTMLFormElement>;
  @Output() ticket = new EventEmitter<NewTicket>();

  onClick(title: string, request: string) {
    const data: NewTicket = {
      title: title,
      request: request
    };
    this.ticket.emit(data);
    this.form?.nativeElement.reset();
  }
}
