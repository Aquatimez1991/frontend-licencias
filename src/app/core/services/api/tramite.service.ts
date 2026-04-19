import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TramiteService {

  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // CUS03: Listar todos
  getTramites(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/tramites`);
  }

  // CUS04: Evaluar
  evaluarTramite(id: number, decision: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/tramites/${id}/evaluar?decision=${decision}`, {});
  }

  // CUS05: Emitir Licencia
  emitirLicencia(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/tramites/${id}/emitir`, {});
  }

  // CUS06: Descargar PDF
  descargarPdf(licenciaId: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/licencias/${licenciaId}/pdf`, {
      responseType: 'blob' // Fundamental para descargar archivos físicos
    });
  }

  // CUS: Validar Licencia Pública
  validarLicencia(numeroLicencia: string): Observable<string> {
    // Expected to return clean text from backend, so responseType: text
    return this.http.get(`${this.apiUrl}/validar/${numeroLicencia}`, { responseType: 'text' });
  }

  // Añade este método debajo de los que ya tienes
  registrarTramite(tramite: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/tramites`, tramite);
  }
}