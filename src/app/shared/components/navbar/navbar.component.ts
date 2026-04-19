import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Asegurar CommonModule
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  private authService = inject(AuthService);
  private router = inject(Router);

  estaAutenticado(): boolean {
    return this.authService.estaAutenticado();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
