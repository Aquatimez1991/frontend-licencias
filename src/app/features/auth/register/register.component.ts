import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  
  username = '';
  password = '';
  nombreCompleto = '';
  documentoIdentidad = '';
  rolSeleccionado: number = 1; // 1 = Administrado, 2 = Evaluador
  mensajeError = '';
  mensajeExito = '';

  constructor(private authService: AuthService, private router: Router) {}

  registrar() {
    if (this.username && this.password && this.nombreCompleto && this.documentoIdentidad) {
      const usuario = {
        username: this.username,
        password: this.password,
        nombreCompleto: this.nombreCompleto,
        documentoIdentidad: this.documentoIdentidad,
        rol: { id: this.rolSeleccionado }
      };

      this.authService.registrar(usuario).subscribe({
        next: (res: any) => {
          this.mensajeExito = 'Usuario registrado exitosamente. Será redirigido al login...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 3000);
        },
        error: (err: any) => {
          console.error('Error en registro:', err);
          this.mensajeError = 'Error al registrar el usuario. Verifique los datos.';
        }
      });
    } else {
      this.mensajeError = 'Por favor complete todos los campos requeridos.';
    }
  }
}
