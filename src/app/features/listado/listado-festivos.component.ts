import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FestivoService } from '../../core/services/festivo.service';
import { Pais } from '../../shared/models/pais';
import { FestivoResponse } from '../../shared/models/festivo-response';

@Component({
  selector: 'app-listado-festivos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './listado-festivos.component.html',
  styleUrls: ['./listado-festivos.component.scss']
})
export class ListadoFestivosComponent implements OnInit {
  formulario: FormGroup;
  paises: Pais[] = [];
  festivos: FestivoResponse[] = [];
  cargando = false;
  error: string | null = null;

  private fb = inject(FormBuilder);
  private festivoService = inject(FestivoService);

  constructor() {
    this.formulario = this.crearFormulario();
  }

  ngOnInit(): void {
    this.cargarPaises();
  }

  crearFormulario(): FormGroup {
    const anioActual = new Date().getFullYear();

    return this.fb.group({
      paisId: ['', [Validators.required, Validators.min(1)]],
      anio: [anioActual, [Validators.required, Validators.min(1900), Validators.max(2100)]]
    });
  }

  cargarPaises(): void {
    this.festivoService.obtenerPaises().subscribe({
      next: (paises: Pais[]) => this.paises = paises,
      error: (error: any) => console.error('Error cargando paises:', error)
    });
  }

  obtenerFestivos(): void {
    if (this.formulario.valid) {
      this.cargando = true;
      this.error = null;
      this.festivos = [];

      const { paisId, anio } = this.formulario.value;

      this.festivoService.obtenerFestivos(paisId, anio).subscribe({
        next: (festivos: FestivoResponse[]) => {
          this.cargando = false;
          this.festivos = festivos;
        },
        error: (error: any) => {
          this.cargando = false;
          this.error = 'Error al obtener los festivos. Por favor, intente nuevamente.';
          console.error('Error:', error);
        }
      });
    } else {
      this.marcarControlesComoTocados();
    }
  }

  private marcarControlesComoTocados(): void {
    Object.keys(this.formulario.controls).forEach(key => {
      this.formulario.get(key)?.markAsTouched();
    });
  }

  limpiarFormulario(): void {
    this.formulario.reset();
    this.festivos = [];
    this.error = null;
  }

  formatearFecha(fecha: string): string {
    try {
      const fechaObj = new Date(fecha);
      return fechaObj.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return fecha;
    }
  }
}