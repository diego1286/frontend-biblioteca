import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Prestamo,
  PrestamoCreateDto,
  PrestamoUpdateDto,
  PrestamoId
} from '../../models/prestamo';

import { DetallePrestamo } from "../../models/detalle-prestamo"


@Injectable({
  providedIn: 'root',
})
export class PrestamoService {

  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/prestamos`;

  listar(): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(this.apiUrl);
  }

  obtenerPorId(id: PrestamoId): Observable<Prestamo> {
    return this.http.get<Prestamo>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: PrestamoCreateDto): Observable<Prestamo> {
    return this.http.post<Prestamo>(
      this.apiUrl,
      data
    );
  }
  actualizar(
    id: PrestamoId,
    data: PrestamoUpdateDto
  ): Observable<Prestamo> {

    return this.http.put<Prestamo>(
      `${this.apiUrl}/${id}`,
      data
    );
  }
  eliminar(id: PrestamoId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  obtenerPorPrestamo(
    idPrestamo: string
  ) {
    return this.http.get<DetallePrestamo[]>(
      `${this.apiUrl}/prestamo/${idPrestamo}`
    );
  }

  quitarEjemplar(
    idDetalle: string
  ) {
    return this.http.delete(
      `${this.apiUrl}/${idDetalle}`
    );
  }


}
