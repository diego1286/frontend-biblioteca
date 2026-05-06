import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Multa,
  MultaCreateDto,
  MultaUpdateDto,
  MultaId
} from "../../models/multa"

@Injectable({
  providedIn: 'root',
})
export class MultaService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/multas`;

  listar(): Observable<Multa[]> {
    return this.http.get<Multa[]>(
      this.apiUrl
    );
  }

  obtenerPorId(
    id: MultaId
  ): Observable<Multa> {

    return this.http.get<Multa>(
      `${this.apiUrl}/${id}`
    );
  }


  crear(
    data: MultaCreateDto
  ): Observable<Multa> {

    return this.http.post<Multa>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: MultaId,
    data: MultaUpdateDto
  ): Observable<Multa> {

    return this.http.put<Multa>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(
    id: MultaId
  ): Observable<void> {

    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    );
  }

}
