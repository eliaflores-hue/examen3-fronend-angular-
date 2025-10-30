import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'empleados',
    loadComponent: () =>
      import('./components/empleados/empleados').then(m => m.EmpleadosComponent)
  },
  { path: '', redirectTo: 'empleados', pathMatch: 'full' },
  { path: '**', redirectTo: 'empleados' }
];