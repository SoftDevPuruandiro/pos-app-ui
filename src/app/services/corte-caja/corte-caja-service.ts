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

/**
 * Interface para la estructura de la respuesta de la API de totales.
 */
interface TotalesDelSistema {
  total_efectivo_sistema: number;
  total_tarjeta_sistema: number;
  total_transferencia_sistema: number;
  total_ventas_sistema: number;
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
   * Obtiene los totales de efectivo, tarjeta y transferencia
   * que se han registrado en el sistema desde el último corte de caja.
   *
   * @returns Un Observable que emite los totales del sistema.
   */
  obtenerTotalesDelSistema(): Observable<{ data: TotalesDelSistema }> {
    // La ruta para este método es la que definimos en el back-end en routes/api.php
    return this.http.get<{ data: TotalesDelSistema }>(`${this.apiUrl}/corte-caja/totales-sistema`);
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
