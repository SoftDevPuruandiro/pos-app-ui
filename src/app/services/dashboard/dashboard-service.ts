import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  /**
   * Obtiene los datos de ventas de la última semana.
   */
  getVentasSemanales(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard/ventas-semanales`);
  }

  /**
   * Obtiene la lista de los 10 productos con menor stock.
   */
  getProductosMenorStock(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard/productos-menor-stock`);
  }

  /**
   * Obtiene las utilidades diarias de la última semana.
   */
  getUtilidadesDiarias(): Observable<any> {
    return this.http.get(`${this.apiUrl}/dashboard/utilidades-diarias`);
  }
}
