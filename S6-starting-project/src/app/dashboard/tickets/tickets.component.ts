import { Component, inject } from '@angular/core';
import { NewTicketComponent } from './new-ticket/new-ticket.component';
import { TicketsService } from './tickets.service';
import { NewTicket } from './new-ticket/new-ticket.model';
import { Ticket } from './ticket/ticket.model';
import { TicketComponent } from './ticket/ticket.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [NewTicketComponent, TicketComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css'
})
export class TicketsComponent {

  private ticketService = inject(TicketsService);

  onAddTicket(data: NewTicket) {
    this.ticketService.addTicket(data);
  }

  get tickets(): Ticket[] {
    return this.ticketService.getTickets();
  }

}
