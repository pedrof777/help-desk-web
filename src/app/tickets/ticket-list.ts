import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Ticket, TicketService } from './ticket.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ticket-list',
  imports: [DatePipe, FormsModule],
  template: `
    <h1>Chamados</h1>

    <form (ngSubmit)="criar()">
      <input name="titulo" placeholder="Título" [(ngModel)]="titulo" maxlength="150" required />
      <select name="prioridade" [(ngModel)]="prioridade">
        <option value="BAIXA">Baixa</option>
        <option value="MEDIA">Média</option>
        <option value="ALTA">Alta</option>
        <option value="CRITICA">Critica</option>
      </select>
      <button type="submit">Criar</button>
    </form>

    @if (erro()) {
      <p>{{ erro() }}</p>
    }

    <ul>
      @for (t of tickets(); track t.id) {
        <li>
          #{{ t.id }} {{ t.titulo }} | {{ t.prioridade }} | {{ t.status }} | SLA:
          {{ t.prazoSla | date: 'dd/MM HH:mm' }}
        </li>
      } @empty {
        <li>Nenhum chamado.</li>
      }
    </ul>
  `,
})
export class TicketList {
  private service = inject(TicketService);

  tickets = signal<Ticket[]>([]);
  erro = signal('');
  titulo = '';
  prioridade = 'MEDIA';

  constructor() {
    this.carregar();
  }

  carregar() {
    this.service.listar().subscribe({
      next: (lista) => this.tickets.set(lista),
      error: () => this.erro.set('Não foi possível carregar os chamados '),
    });
  }

  criar() {
    if (!this.titulo.trim()) return;

    this.erro.set('');
    this.service.criar(this.titulo, this.prioridade).subscribe({
      next: () => {
        this.titulo = '';
        this.carregar();
      },
      error: () => this.erro.set('Não foi possível criar o chamado'),
    });
  }
}
