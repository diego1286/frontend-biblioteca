import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Autor,
  AutorCreateDto,
  AutorUpdateDto,
  AutorId
} from "../../models/autor"

@Injectable({
  providedIn: 'root',
})
export class AutorService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/autores`;

  listar(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.apiUrl);
  }

  obtenerXId(id: AutorId): Observable<Autor> {
    return this.http.get<Autor>(
      `${this.apiUrl}/${id}`
    );
  }

  crear(data: AutorCreateDto): Observable<Autor> {
    return this.http.post<Autor>(
      this.apiUrl,
      data
    );
  }

  actualizar(
    id: AutorId,
    data: AutorUpdateDto
  ): Observable<Autor> {

    return this.http.put<Autor>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  eliminar(id: AutorId): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${id}`
    )
  }




}
