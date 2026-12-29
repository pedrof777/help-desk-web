import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  template: `
    <form (ngSubmit)="entrar()">
      <h1>Helpdesk</h1>
      <input name="email" type="email" placeholder="E-mail" [(ngModel)]="email" required />
      <input name="senha" type="password" placeholder="Senha" [(ngModel)]="senha" required />
      <button type="submit">Entrar</button>
      @if (mensagem()) {
        <p>{{ mensagem() }}</p>
      }
    </form>
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  senha = '';
  mensagem = signal('');

  entrar() {
    this.auth.login(this.email, this.senha).subscribe({
      next: () => this.router.navigateByUrl('/tickets'),
      error: (err) =>
        this.mensagem.set(
          err.status === 401 ? 'E-mail ou senha inválidos' : 'Erro ao conectar na API',
        ),
    });
  }
}
