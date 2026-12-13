import { Injectable } from "@angular/core";
import { Ticket } from "./ticket/ticket.model";
import { NewTicket } from "./new-ticket/new-ticket.model";

@Injectable({ providedIn: 'root'})
export class TicketsService {

    private tickets: Ticket[];

    constructor() {
        this.tickets = [];
    }

    getTickets(): Ticket[] {
        return this.tickets;
    }

    addTicket(data: NewTicket): void {
        const newTicket: Ticket = {
            id: new Date().toString(),
            title: data.title,
            request: data.request,
            status: "open"
        };
        this.tickets.unshift(newTicket);
    }

    markClosed(id: string) {
        const ticket = this.tickets.find(t => t.id === id);
        if (ticket)
            ticket.status = 'closed';
    }

}