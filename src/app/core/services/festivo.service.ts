import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { VerificacionResponse } from '../../shared/models/verificacion-response';
import { FestivoResponse } from '../../shared/models/festivo-response'; 
import { Pais } from '../../shared/models/pais';

@Injectable({
  providedIn: 'root'
})
export class FestivoService {

  private readonly API_URL = `${environment.apiUrl}/calendario`;

  constructor(private http: HttpClient) {}

  verificarFecha(paisId: number, ano: number, mes: number, dia: number): Observable<VerificacionResponse> {
    const url = `${this.API_URL}/verificar/${paisId}/${ano}/${mes}/${dia}`;
    return this.http.get<VerificacionResponse>(url);
  }

  obtenerFestivos(paisId: number, año: number): Observable<FestivoResponse[]> {
    const url = `${this.API_URL}/festivos/${paisId}/${año}`;
    return this.http.get<FestivoResponse[]>(url);
  }

  obtenerPaises(): Observable<Pais[]> {
    return this.http.get<Pais[]>(`${this.API_URL}/paises`);
  }
}
