import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { BandejaComponent } from './features/tramites/bandeja/bandeja.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'tramites', component: BandejaComponent },
  { path: '**', redirectTo: '/login' } // Redirige cualquier ruta no encontrada al login
];