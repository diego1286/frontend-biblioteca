import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Ejemplar,
  EjemplarCreateDto,
  EjemplarUpdateDto,
  EjemplarId
} from '../../models/ejemplar';

@Injectable({
  providedIn: 'root',
})
export class EjemplarService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/ejemplares`;


  listar(): Observable<Ejemplar[]> {
    return this.http.get<Ejemplar[]>(this.apiUrl);
  }

  obtenerPorId(id: EjemplarId): Observable<Ejemplar> {
    return this.http.get<Ejemplar>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: EjemplarCreateDto): Observable<Ejemplar> {
    return this.http.post<Ejemplar>(
      this.apiUrl,
      data
    );
  }
  actualizar(
    id: EjemplarId,
    data: EjemplarUpdateDto
  ): Observable<Ejemplar> {

    return this.http.put<Ejemplar>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: EjemplarId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

  buscarPorCodigo(codigo: string): Observable<Ejemplar> {
    return this.http.get<Ejemplar>(
      `${this.apiUrl}/codigo/${codigo}`
    );
  }

  listarDisponibles(): Observable<Ejemplar[]> {
    return this.http.get<Ejemplar[]>(
      `${this.apiUrl}?estado=disponible`
    );
  }

}
