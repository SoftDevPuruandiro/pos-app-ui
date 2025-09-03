import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // Revisa si el token existe en el almacenamiento local
  const isAuthenticated = !!localStorage.getItem('auth_token');

  if (isAuthenticated) {
    return true; // Permite la navegación
  } else {
    // Redirige al login y previene la navegación
    router.navigate(['/login']);
    return false;
  }
};
