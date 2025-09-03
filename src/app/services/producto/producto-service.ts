import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Producto } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
  private apiUrl = environment.apiUrl;
  private http = inject(HttpClient);

  /**
   * Obtiene la lista de todos los productos del backend.
   * @returns Un Observable con el array de productos.
   */
  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos`);
  }

  /**
   * Obtiene los detalles de un producto específico por su ID.
   * @param id El ID del producto.
   * @returns Un Observable con los detalles del producto.
   */
  obtenerDetalleProducto(id: number): Observable<Producto> {
    return this.http.get<Producto>(`${this.apiUrl}/productos/${id}`);
  }

  /**
   * Registra un nuevo producto en el backend.
   * @param producto El objeto del producto a registrar.
   * @returns Un Observable con la respuesta de la API.
   */
  registrarProducto(producto: Producto): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/productos`, producto);
  }

  /**
   * Actualiza un producto existente en el backend.
   * @param id El ID del producto a actualizar.
   * @param producto El objeto con la información actualizada del producto.
   * @returns Un Observable con la respuesta de la API.
   */
  actualizarProducto(id: number, producto: Producto): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/productos/${id}`, producto);
  }

  /**
   * Elimina un producto del backend por su ID.
   * @param id El ID del producto a eliminar.
   * @returns Un Observable con la respuesta de la API.
   */
  eliminarProducto(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/productos/${id}`);
  }
}
