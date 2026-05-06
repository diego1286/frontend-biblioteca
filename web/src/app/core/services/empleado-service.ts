import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Empleado,
  EmpleadoCreateDto,
  EmpleadoUpdateDto,
  EmpleadoId
} from '../../models/empleado';

@Injectable({
  providedIn: 'root',
})
export class EmpleadoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/empleados`;



  listar(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(this.apiUrl);
  }

  obtenerPorId(id: EmpleadoId): Observable<Empleado> {
    return this.http.get<Empleado>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: EmpleadoCreateDto): Observable<Empleado> {
    return this.http.post<Empleado>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: EmpleadoId,
    data: EmpleadoUpdateDto
  ): Observable<Empleado> {

    return this.http.put<Empleado>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: EmpleadoId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  listarActivos(): Observable<Empleado[]> {
    return this.http.get<Empleado[]>(
      `${this.apiUrl}?estado=activo`
    );
  }

  obtenerPorUsuario(idUsuario: string) {
    return this.http.get<Empleado>(
      `${this.apiUrl}/usuario/${idUsuario}`
    );
  }




}
