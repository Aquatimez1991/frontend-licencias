import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TramiteService } from '../../../core/services/api/tramite.service';

@Component({
  selector: 'app-validacion',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './validacion.component.html'
})
export class ValidacionComponent implements OnInit {

  numeroLicencia: string = '';
  resultado: string | null = null;
  esValido: boolean = false;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private tramiteService: TramiteService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.numeroLicencia = params.get('numeroLicencia') || '';
      if (this.numeroLicencia) {
        this.validar(this.numeroLicencia);
      } else {
        this.resultado = 'No se proporcionó un número de licencia para validar.';
        this.cargando = false;
      }
    });
  }

  validar(numero: string) {
    this.tramiteService.validarLicencia(numero).subscribe({
      next: (res) => {
        this.resultado = res;
        this.esValido = res.startsWith('VÁLIDO');
        this.cargando = false;
      },
      error: (err) => {
        // En caso de 404 (Inválido) o cualquier otro error
        if (err.status === 404 && err.error) {
          this.resultado = typeof err.error === 'string' ? err.error : 'INVÁLIDO - Documento no existe o fue revocado.';
        } else {
          this.resultado = 'INVÁLIDO - Hubo un error al conectar con el servidor de validación.';
        }
        this.esValido = false;
        this.cargando = false;
      }
    });
  }
}
