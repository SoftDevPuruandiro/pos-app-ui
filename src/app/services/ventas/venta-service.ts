import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Venta } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class VentaService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  /**
   * Registra una nueva venta en el backend.
   * @param venta El objeto de la venta a registrar.
   * @returns Un Observable con la respuesta de la API.
   */
  registrarVenta(venta: Venta): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/ventas`, venta);
  }

  /**
   * Obtiene la lista de todas las ventas del backend.
   * @returns Un Observable con el array de ventas.
   */
  obtenerVentas(): Observable<Venta[]> {
    return this.http.get<Venta[]>(`${this.apiUrl}/ventas`);
  }

  /**
   * Obtiene los detalles de una venta específica por su ID.
   * @param id El ID de la venta.
   * @returns Un Observable con los detalles de la venta.
   */
  obtenerDetalleVenta(id: number): Observable<Venta> {
    return this.http.get<Venta>(`${this.apiUrl}/ventas/${id}`);
  }

  /**
   * Elimina una venta del backend por su ID.
   * @param id El ID de la venta a eliminar.
   * @returns Un Observable con la respuesta de la API.
   */
  eliminarVenta(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/ventas/${id}`);
  }
}
