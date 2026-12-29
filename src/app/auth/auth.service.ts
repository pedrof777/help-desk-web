import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private api = 'http://localhost:8080';

  login(email: string, senha: string) {
    return this.http
      .post<{ token: string }>(`${this.api}/auth/login`, { email, senha })
      .pipe(tap((res) => localStorage.setItem('token', res.token)));
  }
}
