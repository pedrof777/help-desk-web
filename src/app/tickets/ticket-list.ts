import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Ticket, TicketService } from './ticket.service';

@Component({
  selector: 'app-ticket-list',
  imports: [DatePipe],
  template: `
    <h1>Chamados</h1>
    @if (erro()) {
      <p>{{ erro() }}</p>
    }
    <ul>
      @for (t of tickets(); track t.id) {
        <li>
          #{{ t.id }} {{ t.titulo }} | {{ t.prioridade }} | {{ t.status }} | SLA:
          {{ t.prazoSla | date: 'dd/mm HH:mm' }}
        </li>
      } @empty {
        <li>Nenhum chamado.</li>
      }
    </ul>
  `,
})
export class TicketList {
  tickets = signal<Ticket[]>([]);
  erro = signal('');

  constructor() {
    inject(TicketService)
      .listar()
      .subscribe({
        next: (lista) => this.tickets.set(lista),
        error: () => this.erro.set('Não foi possível carregar chamados'),
      });
  }
}
