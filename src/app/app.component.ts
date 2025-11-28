import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { ListadoFestivosComponent } from './features/listado/listado-festivos.component';
import { VerificacionFechaComponent } from './features/verificacion/verificacion-fecha.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    RouterOutlet,
    ListadoFestivosComponent,
    VerificacionFechaComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend-festivos';
  titulo = 'Sistema de Festivos';
  
  itemsMenu = [
    { 
      texto: 'Verificación', 
      ruta: '/verificacion',
      icono: '✓',
      etiqueta: 'Verificar fecha'
    },
    { 
      texto: 'Listado', 
      ruta: '/listado', 
      icono: '📅',
      etiqueta: 'Listar festivos'
    }
  ];
}