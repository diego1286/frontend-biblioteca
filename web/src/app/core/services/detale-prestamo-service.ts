import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  DetallePrestamo,
  DetallePrestamoCreateDto,
  DetallePrestamoUpdateDto,
  DetallePrestamoId
} from "../../models/detalle-prestamo"

@Injectable({
  providedIn: 'root',
})
export class DetalePrestamoService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/detalle-prestamos`;

  listar(): Observable<DetallePrestamo[]> {
    return this.http.get<DetallePrestamo[]>(
      this.apiUrl
    );
  }

  obtenerPorId(
    id: DetallePrestamoId
  ): Observable<DetallePrestamo> {

    return this.http.get<DetallePrestamo>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(
    data: DetallePrestamoCreateDto
  ): Observable<DetallePrestamo> {

    return this.http.post<DetallePrestamo>(
      this.apiUrl,
      data
    );
  }
  actualizar(
    id: DetallePrestamoId,
    data: DetallePrestamoUpdateDto
  ): Observable<DetallePrestamo> {

    return this.http.put<DetallePrestamo>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(
    id: DetallePrestamoId
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

}
