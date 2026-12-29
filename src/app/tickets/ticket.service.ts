import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Ticket {
  id: number;
  titulo: string;
  prioridade: string;
  status: string;
  criadoEm: string;
  prazoSla: string;
}

@Injectable({ providedIn: 'root' })
export class TicketService {
  private http = inject(HttpClient);

  listar() {
    return this.http.get<Ticket[]>('http://localhost:8080/tickets');
  }
}
