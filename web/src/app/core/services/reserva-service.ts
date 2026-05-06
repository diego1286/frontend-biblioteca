import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Reserva,
  ReservaCreateDto,
  ReservaUpdateDto,
  ReservaId
} from '../../models/reserva';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/reservas`;

  listar(): Observable<Reserva[]> {
    return this.http.get<Reserva[]>(this.apiUrl);
  }

  obtenerPorId(id: ReservaId): Observable<Reserva> {
    return this.http.get<Reserva>(
      `${this.apiUrl}/${id}`
    );
  }
  crear(data: ReservaCreateDto): Observable<Reserva> {
    return this.http.post<Reserva>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: ReservaId,
    data: ReservaUpdateDto
  ): Observable<Reserva> {

    return this.http.put<Reserva>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: ReservaId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  listarActivas() {
    return this.http.get<Reserva[]>(
      `${this.apiUrl}?estado=activa`
    );
  }

  obtenerPorUsuario(idUsuario: string) {
    return this.http.get<Reserva[]>(
      `${this.apiUrl}/usuario/${idUsuario}`
    );
  }
  confirmar(
    id: ReservaId
  ) {
    return this.http.patch(
      `${this.apiUrl}/${id}/confirmar`,
      {}
    );
  }

  cancelar(
    id: ReservaId
  ) {
    return this.http.patch(
      `${this.apiUrl}/${id}/cancelar`,
      {}
    );
  }

}
