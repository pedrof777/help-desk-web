import { Routes } from '@angular/router';
import { Login } from './auth/login';
import { TicketList } from './tickets/ticket-list';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'tickets', component: TicketList, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
