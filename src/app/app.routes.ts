import { Routes } from '@angular/router';
import { VerificacionFechaComponent } from './features/verificacion/verificacion-fecha.component';
import { ListadoFestivosComponent } from './features/listado/listado-festivos.component';

export const routes: Routes = [
  { path: 'verificacion', component: VerificacionFechaComponent },
  { path: 'listado', component: ListadoFestivosComponent },
  { path: '', redirectTo: '/verificacion', pathMatch: 'full' },
  { path: '**', redirectTo: '/verificacion' }
];