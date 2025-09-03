import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Layout } from './layout/layout';
import { Ventas } from './ventas/ventas';
import { Inventario } from './inventario/inventario';
import { CorteCaja } from './corte-caja/corte-caja';
import { Dashboard } from './dashboard/dashboard';
import { Configuracion } from './configuracion/configuracion';

import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  // Ruta de login no protegida
  { path: 'login', component: Login },

  // Rutas protegidas que requieren autenticación
  // Si el usuario no está autenticado, será redirigido al login por el guard
  {
    path: '',
    component: Layout,
    canActivate: [authGuard], // Aplica el guard a la ruta padre
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'ventas', component: Ventas },
      { path: 'inventario', component: Inventario },
      { path: 'corte-caja', component: CorteCaja },
      { path: 'configuracion', component: Configuracion },
      { path: '', redirectTo: 'ventas', pathMatch: 'full' }
    ]
  }
];
