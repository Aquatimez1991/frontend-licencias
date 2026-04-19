import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
// Verifica que esta ruta apunte exactamente a donde creaste tu servicio
import { AuthService } from '../../../core/services/auth/auth.service'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  
  username = '';
  password = '';
  mensajeError = '';

  constructor(private authService: AuthService, private router: Router) {}

  ingresar() {
    if (this.username && this.password) {
      // Aquí estamos llamando al método login del servicio
      this.authService.login({ username: this.username, password: this.password }).subscribe({
        // Solución a los errores ts:7006: agregar ": any"
        next: (res: any) => {
          console.log('Login exitoso:', res);
          this.router.navigate(['/tramites']);
        },
        error: (err: any) => {
          console.error('Error en login:', err);
          this.mensajeError = 'Usuario o contraseña incorrectos';
        }
      });
    }
  }
}