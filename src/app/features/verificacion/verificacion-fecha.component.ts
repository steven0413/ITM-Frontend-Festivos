import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FestivoService } from '../../core/services/festivo.service';
import { VerificacionResponse } from '../../shared/models/verificacion-response';
import { Pais } from '../../shared/models/pais';

@Component({
  selector: 'app-verificacion-fecha',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './verificacion-fecha.component.html',
  styleUrls: ['./verificacion-fecha.component.scss']
})
export class VerificacionFechaComponent implements OnInit {
  formulario: FormGroup;
  paises: Pais[] = [];
  resultado: VerificacionResponse | null = null;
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
      anio: [anioActual, [Validators.required, Validators.min(1900), Validators.max(2100)]],
      mes: ['', [Validators.required, Validators.min(1), Validators.max(12)]],
      dia: ['', [Validators.required, Validators.min(1), Validators.max(31)]]
    });
  }

  cargarPaises(): void {
    this.festivoService.obtenerPaises().subscribe({
      next: (paises: Pais[]) => this.paises = paises,
      error: (error: any) => console.error('Error cargando paises:', error)
    });
  }

  verificarFecha(): void {
    if (this.formulario.valid) {
      this.cargando = true;
      this.error = null;
      this.resultado = null;

      const { paisId, anio, mes, dia } = this.formulario.value;

      this.festivoService.verificarFecha(paisId, anio, mes, dia).subscribe({
        next: (response: VerificacionResponse) => {
          this.cargando = false;
          this.resultado = response;
        },
        error: (error: any) => {
          this.cargando = false;
          this.error = 'Error al verificar la fecha. Por favor, intente nuevamente.';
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
    this.resultado = null;
    this.error = null;
  }
}