import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Layout } from './layout/layout';
import { Ventas } from './ventas/ventas';
import { Inventario } from './inventario/inventario';
import { CorteCaja } from './corte-caja/corte-caja';
import { Dashboard } from './dashboard/dashboard';
import { Configuracion } from './configuracion/configuracion';
export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '',
    component: Layout,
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
