import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CorteCaja } from '../../models/models';
import { environment } from '../../../environments/environment';

export interface ApiResponse<T> {
  status: boolean;
  message?: string;
  data?: T;
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CorteCajaService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  /**
   * Obtiene todos los cortes de caja del servidor.
   * @returns Un Observable que emite un array de objetos CorteCaja.
   */
  obtenerCortesDeCaja(): Observable<ApiResponse<CorteCaja[]>> {
    return this.http.get<ApiResponse<CorteCaja[]>>(`${this.apiUrl}/corte-caja`);
  }

  /**
   * Crea un nuevo registro de corte de caja en el servidor.
   * @param corteDeCaja El objeto CorteCaja con los datos del corte.
   * @returns Un Observable que emite el objeto CorteCaja creado por el servidor.
   */
  crearCorteDeCaja(corteDeCaja: CorteCaja): Observable<ApiResponse<CorteCaja>> {
    return this.http.post<ApiResponse<CorteCaja>>(`${this.apiUrl}/corte-caja`, corteDeCaja);
  }
}
