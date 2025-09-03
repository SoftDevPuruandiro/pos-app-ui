import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

// Importaciones de Angular Material
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

// Importaciones del servicio de autenticación y las interfaces
import { AuthService } from '../../services/auth/auth-service';
import { AuthCredentials, AuthResponse } from '../../models/models';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    HttpClientModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  username = '';
  password = '';
  error = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    // Revisa si el usuario ya está autenticado al iniciar el componente
    if (this.authService.isAuthenticated()) {
      // Redirige al dashboard si ya hay un token válido
      this.router.navigate(['/dashboard']);
    }
  }

  login() {
    this.error = '';
    const credentials: AuthCredentials = {
      username: this.username,
      password: this.password
    };

    this.authService.login(credentials).subscribe({
      next: (response: AuthResponse) => {
        if (response.status && response.access_token) {
          this.authService.setToken(response.access_token);
          this.router.navigate(['/dashboard']);
        } else {
          this.error = response.message || 'Error desconocido';
        }
      },
      error: (err) => {
        this.error = 'Usuario o contraseña incorrectos';
        console.error('Error en la solicitud de login:', err);
      }
    });
  }
}
