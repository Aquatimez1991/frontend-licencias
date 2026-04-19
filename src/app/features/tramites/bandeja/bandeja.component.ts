import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TramiteService } from '../../../core/services/api/tramite.service';
import { FormsModule } from '@angular/forms'; // Necesario para el Modal

@Component({
  selector: 'app-bandeja',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bandeja.component.html'
})
export class BandejaComponent implements OnInit {
  
  tramites: any[] = [];
  rolUsuario: string = ''; // Guardará si es ROLE_ADMINISTRADO o ROLE_EVALUADOR
  
  // Variables para el modal propio
  mostrarModal = false;
  tipoTramiteSeleccionado = 1; // Por defecto

  constructor(private tramiteService: TramiteService) {}

  ngOnInit(): void {
    // Obtenemos el rol desde el LocalStorage al cargar la página
    this.rolUsuario = localStorage.getItem('rol') || '';
    this.cargarTramites();
  }

  cargarTramites() {
    this.tramiteService.getTramites().subscribe({
      next: (data) => this.tramites = data,
      error: (err) => console.error('Error cargando trámites', err)
    });
  }

  abrirModalTramite() {
    this.mostrarModal = true;
  }

  cerrarModalTramite() {
    this.mostrarModal = false;
  }

  // CUS02: Crear Nuevo Trámite
  crearNuevoTramite() {
    // Recuperamos el ID del usuario logueado desde el localStorage (que guardamos en el login)
    const tokenParts = localStorage.getItem('token')?.split('-');
    const usuarioId = tokenParts ? tokenParts[tokenParts.length - 1] : null;

    if (!usuarioId) return;

    const nuevoTramite = {
      administrado: { id: parseInt(usuarioId) }, // El ID real del que inició sesión
      tipoTramite: { id: this.tipoTramiteSeleccionado } // Basado en la selección
    };

    this.tramiteService.registrarTramite(nuevoTramite).subscribe({
      next: () => {
        alert('Trámite registrado con éxito');
        this.cerrarModalTramite();
        this.cargarTramites();
      }
    });
  }

  evaluar(id: number, decision: string) {
    this.tramiteService.evaluarTramite(id, decision).subscribe({
      next: () => this.cargarTramites(),
      error: (err) => console.error('Error evaluando', err)
    });
  }

  emitir(id: number) {
    this.tramiteService.emitirLicencia(id).subscribe({
      next: () => this.cargarTramites(),
      error: (err) => console.error('Error emitiendo', err)
    });
  }

  descargar(licenciaId: number, numeroLicencia: string) {
    this.tramiteService.descargarPdf(licenciaId).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Licencia_${numeroLicencia}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  obtenerClaseEstado(estado: string): string {
    switch(estado) {
      case 'PENDIENTE': return 'bg-warning text-dark';
      case 'APROBADO': return 'bg-success';
      case 'RECHAZADO': return 'bg-danger';
      case 'EMITIDO': return 'bg-primary';
      default: return 'bg-secondary';
    }
  }
}