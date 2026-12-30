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

  listar(status = '') {
    const params: Record<string, string> = status ? { status } : {};
    return this.http.get<Ticket[]>('http://localhost:8080/tickets', { params });
  }

  criar(titulo: string, prioridade: string) {
    return this.http.post<Ticket>('http://localhost:8080/tickets', { titulo, prioridade });
  }

  mudarStatus(id: number, status: string) {
    return this.http.patch<Ticket>(`http://localhost:8080/tickets/${id}/status`, { status });
  }
}
