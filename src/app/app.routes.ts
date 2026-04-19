import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { BandejaComponent } from './features/tramites/bandeja/bandeja.component';
import { ValidacionComponent } from './features/tramites/validacion/validacion.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'tramites', component: BandejaComponent },
  { path: 'validar/:numeroLicencia', component: ValidacionComponent },
  { path: '**', redirectTo: '/login' } // Redirige cualquier ruta no encontrada al login
];