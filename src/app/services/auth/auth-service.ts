import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthCredentials, AuthResponse } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // URL base de la API, tomada del archivo de entorno.
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  /**
   * Envía una solicitud de login al backend.
   * @param credentials Un objeto que contiene el nombre de usuario y la contraseña.
   * @returns Un Observable con la respuesta de la API (por lo general, incluye un token).
   */
  login(credentials: AuthCredentials): Observable<AuthResponse> {
    // La ruta comúnmente utilizada para el login es /api/auth/login.
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials);
  }

  /**
   * Envía una solicitud de logout al backend.
   * @returns Un Observable con la respuesta de la API.
   */
  logout(): Observable<any> {
    // La ruta comúnmente utilizada para el logout es /api/auth/logout.
    return this.http.post(`${this.apiUrl}/auth/logout`, {});
  }

  /**
   * Guarda el token de autenticación en el almacenamiento local del navegador.
   * @param token El token de autenticación a guardar.
   */
  setToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  /**
   * Obtiene el token de autenticación del almacenamiento local.
   * @returns El token de autenticación o null si no existe.
   */
  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  /**
   * Elimina el token del almacenamiento local.
   */
  removeToken(): void {
    localStorage.removeItem('auth_token');
  }

  /**
   * Verifica si el usuario está autenticado comprobando si existe un token.
   * @returns Verdadero si hay un token, falso en caso contrario.
   */
  isAuthenticated(): boolean {
    return this.getToken() !== null;
  }
}
