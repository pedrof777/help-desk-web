import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Ticket, TicketService } from './ticket.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ticket-list',
  imports: [DatePipe, FormsModule],
  template: `
    <h1>Chamados</h1>

    <button (click)="sair()">Sair</button>

    <select name="filtro" [(ngModel)]="filtro" (ngModelChange)="carregar()">
      <option value="">Todos</option>
      <option value="ABERTO">Abertos</option>
      <option value="EM_ATENDIMENTO">Em atendimento</option>
      <option value="RESOLVIDO">Resolvido</option>
    </select>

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

          @if (t.status === 'ABERTO') {
            <button (click)="mudarStatus(t.id, 'EM_ATENDIMENTO')">Atender</button>
          }
          @if (t.status === 'EM_ATENDIMENTO') {
            <button (click)="mudarStatus(t.id, 'RESOLVIDO')">Resolver</button>
            <button (click)="mudarStatus(t.id, 'ABERTO')">Reabrir</button>
          }
        </li>
      } @empty {
        <li>Nenhum chamado.</li>
      }
    </ul>
  `,
})
export class TicketList {
  private service = inject(TicketService);
  private router = inject(Router);

  tickets = signal<Ticket[]>([]);
  erro = signal('');
  titulo = '';
  prioridade = 'MEDIA';
  filtro = '';

  constructor() {
    this.carregar();
  }

  carregar() {
    this.service.listar(this.filtro).subscribe({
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

  mudarStatus(id: number, status: string) {
    this.erro.set('');
    this.service.mudarStatus(id, status).subscribe({
      next: () => this.carregar(),
      error: () => this.erro.set('Não foi possível mudar o status'),
    });
  }

  sair() {
    localStorage.removeItem('token');
    this.router.navigateByUrl('/login');
  }
}
